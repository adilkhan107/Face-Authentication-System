from flask import Flask, jsonify, request, render_template
from flask_cors import CORS
import os
import cv2
import numpy as np
from werkzeug.utils import secure_filename
from face_utils import FaceAuthenticator

app = Flask(__name__)
CORS(app)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Create upload folder
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Initialize face authenticator
face_auth = FaceAuthenticator()

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}


def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


@app.route("/")
def home():
    return jsonify({
        "message": "Face Authentication System Running",
        "endpoints": {
            "POST /api/register": "Register a new user with face",
            "POST /api/login": "Authenticate user with face",
            "GET /api/users": "List all registered users",
            "GET /api/health": "Health check"
        }
    })


@app.route("/api/health", methods=["GET"])
def health():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "service": "Face Authentication System"})


@app.route("/api/register", methods=["POST"])
def register():
    """
    Register a new user with their face image
    Expected: multipart/form-data with 'username' and 'image' file
    """
    try:
        # Validate inputs
        if 'username' not in request.form:
            return jsonify({"success": False, "message": "Username required"}), 400
        
        if 'image' not in request.files:
            return jsonify({"success": False, "message": "Image file required"}), 400
        
        username = request.form['username'].strip()
        file = request.files['image']
        
        # Validate username
        if not username or len(username) < 3:
            return jsonify({"success": False, "message": "Username must be at least 3 characters"}), 400
        
        # Validate file
        if file.filename == '':
            return jsonify({"success": False, "message": "No file selected"}), 400
        
        if not allowed_file(file.filename):
            return jsonify({"success": False, "message": "Invalid file type. Allowed: png, jpg, jpeg, gif"}), 400
        
        # Save uploaded file
        filename = secure_filename(f"{username}_temp.jpg")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Save a debug copy to inspect
        import shutil
        shutil.copy(filepath, os.path.join(app.config['UPLOAD_FOLDER'], 'debug_last_register.jpg'))
        print(f"[DEBUG] Saved register image to uploads/debug_last_register.jpg")
        
        # Register user
        result = face_auth.register_user(username, filepath)
        
        # Clean up temp file
        if os.path.exists(filepath):
            os.remove(filepath)
        
        status_code = 200 if result["success"] else 400
        return jsonify(result), status_code
    
    except Exception as e:
        return jsonify({"success": False, "message": f"Error: {str(e)}"}), 500


@app.route("/api/login", methods=["POST"])
def login():
    """
    Authenticate user with face image
    Expected: multipart/form-data with 'username' and 'image' file
    """
    try:
        # Validate inputs
        if 'username' not in request.form:
            return jsonify({"success": False, "message": "Username required"}), 400
        
        if 'image' not in request.files:
            return jsonify({"success": False, "message": "Image file required"}), 400
        
        username = request.form['username'].strip()
        file = request.files['image']
        
        # Validate inputs
        if not username:
            return jsonify({"success": False, "message": "Username cannot be empty"}), 400
        
        if file.filename == '':
            return jsonify({"success": False, "message": "No file selected"}), 400
        
        if not allowed_file(file.filename):
            return jsonify({"success": False, "message": "Invalid file type"}), 400
        
        # Save uploaded file
        filename = secure_filename(f"{username}_login_temp.jpg")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Authenticate user
        result = face_auth.authenticate_user(username, filepath)
        
        # Clean up temp file
        if os.path.exists(filepath):
            os.remove(filepath)
        
        status_code = 200 if result["success"] else 401
        return jsonify(result), status_code
    
    except Exception as e:
        return jsonify({"success": False, "message": f"Error: {str(e)}"}), 500


@app.route("/api/users", methods=["GET"])
def get_users():
    """Get list of all registered users"""
    try:
        users = face_auth.list_registered_users()
        return jsonify({"success": True, "users": users, "count": len(users)})
    except Exception as e:
        return jsonify({"success": False, "message": f"Error: {str(e)}"}), 500


if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0', port=5000)
