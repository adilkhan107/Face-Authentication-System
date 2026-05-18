import cv2
import os

# Create folder
os.makedirs("face_data", exist_ok=True)

# Start webcam
cap = cv2.VideoCapture(0)

# Check camera
if not cap.isOpened():
    print("Camera not opened")
    exit()

print("Press S to save photo")
print("Press Q to quit")

while True:

    ret, frame = cap.read()

    # If frame not captured
    if not ret:
        print("Failed to capture image")
        break

    # Show camera
    cv2.imshow("Camera", frame)

    key = cv2.waitKey(1)

    # Save image
    if key == ord('s'):

        path = "face_data/adil.jpg"

        cv2.imwrite(path, frame)

        print("Photo Saved")
        print("Saved at:", path)

        break

    # Quit
    elif key == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()