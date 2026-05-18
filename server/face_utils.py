import os
import sqlite3
import pickle
import cv2
import numpy as np
from PIL import Image

DB_PATH = "face_auth.db"


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            encoding BLOB NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.commit()
    conn.close()


def load_image_bgr(image_path):
    """Load image as BGR using PIL then convert — avoids cv2.imread path encoding issues."""
    img = Image.open(image_path).convert("RGB")
    arr = np.array(img, dtype=np.uint8)
    return cv2.cvtColor(arr, cv2.COLOR_RGB2BGR)


def get_face_cascade():
    cascade_path = cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
    return cv2.CascadeClassifier(cascade_path)


def extract_face_encoding(image_path):
    """
    Detect face and return a simple encoding using pixel histogram of the face region.
    Returns None if no face found.
    """
    img_bgr = load_image_bgr(image_path)
    gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)

    face_cascade = get_face_cascade()
    faces = face_cascade.detectMultiScale(
        gray,
        scaleFactor=1.1,
        minNeighbors=4,
        minSize=(60, 60)
    )

    print(f"[DEBUG] Faces detected: {len(faces)}, image shape: {img_bgr.shape}")

    if len(faces) == 0:
        # Try with more lenient params
        faces = face_cascade.detectMultiScale(
            gray,
            scaleFactor=1.05,
            minNeighbors=2,
            minSize=(30, 30)
        )
        print(f"[DEBUG] Faces detected (lenient): {len(faces)}")

    if len(faces) == 0:
        return None

    # Use the largest face
    x, y, w, h = max(faces, key=lambda f: f[2] * f[3])

    # Crop and resize face region
    face_roi = gray[y:y+h, x:x+w]
    face_resized = cv2.resize(face_roi, (100, 100))

    # Normalize and flatten as encoding
    face_norm = face_resized.astype(np.float32) / 255.0
    encoding = face_norm.flatten()

    return encoding


def compare_encodings(enc1, enc2, threshold=0.15):
    """Compare two face encodings using normalized pixel difference."""
    diff = np.mean(np.abs(enc1 - enc2))
    print(f"[DEBUG] Face difference score: {diff:.4f} (threshold: {threshold})")
    return diff < threshold, float(diff)


class FaceAuthenticator:

    def __init__(self, tolerance=0.15):
        self.tolerance = tolerance
        init_db()

    def register_user(self, username, image_path):
        try:
            encoding = extract_face_encoding(image_path)
            if encoding is None:
                return {"success": False, "message": "No face detected. Make sure your face is clearly visible and well lit."}

            conn = get_db()
            try:
                conn.execute(
                    "INSERT INTO users (username, encoding) VALUES (?, ?)",
                    (username, pickle.dumps(encoding))
                )
                conn.commit()
                return {"success": True, "message": f"User '{username}' registered successfully"}
            except sqlite3.IntegrityError:
                conn.execute(
                    "UPDATE users SET encoding = ? WHERE username = ?",
                    (pickle.dumps(encoding), username)
                )
                conn.commit()
                return {"success": True, "message": f"User '{username}' updated successfully"}
            finally:
                conn.close()
        except Exception as e:
            return {"success": False, "message": str(e)}

    def authenticate_user(self, username, image_path):
        try:
            conn = get_db()
            row = conn.execute("SELECT encoding FROM users WHERE username = ?", (username,)).fetchone()
            conn.close()

            if not row:
                return {"success": False, "message": f"User '{username}' not found. Please register first."}

            known_encoding = pickle.loads(row["encoding"])
            test_encoding = extract_face_encoding(image_path)

            if test_encoding is None:
                return {"success": False, "message": "No face detected. Make sure your face is clearly visible."}

            matched, distance = compare_encodings(known_encoding, test_encoding, self.tolerance)

            if matched:
                return {"success": True, "message": f"Welcome back, {username}!", "distance": distance}
            else:
                return {"success": False, "message": "Face does not match. Try again.", "distance": distance}
        except Exception as e:
            return {"success": False, "message": str(e)}

    def list_registered_users(self):
        conn = get_db()
        rows = conn.execute("SELECT username, created_at FROM users ORDER BY created_at DESC").fetchall()
        conn.close()
        return [{"username": r["username"], "created_at": r["created_at"]} for r in rows]
