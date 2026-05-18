# How to Use — Face Authentication System

This guide explains how to run and use the Face Authentication System step by step.

---

## Step 1 — Start the Backend

Open a terminal and run:

```bash
cd server
python app.py
```

You should see:
```
* Running on http://127.0.0.1:5000
```

Keep this terminal open.

---

## Step 2 — Start the Frontend

Open a second terminal and run:

```bash
cd clint
npm install
npm run dev
```

You should see:
```
VITE ready in ...ms
➜  Local: http://localhost:5173/
```

---

## Step 3 — Open the App

Open your browser and go to:

```
http://localhost:5173
```

> If port 5173 is taken, Vite will use 5174. Check the terminal output.

---

## Step 4 — Register Your Face

1. Click **Register** in the navigation
2. Type a username (at least 3 characters)
3. Click **Open Camera**
4. Allow camera access when the browser asks
5. Look directly at the camera — make sure your face is well lit and centered
6. Click **Capture**
7. Wait a moment — you will see **Registration Successful**

Your face encoding is now saved in the database.

---

## Step 5 — Login with Your Face

1. Click **Login** in the navigation
2. Type the same username you registered with
3. Click **Start Authentication**
4. Look at the camera
5. Click **Start Authentication** again to capture your face
6. If your face matches → you are logged in successfully

---

## Troubleshooting

**Camera access denied**
- Click the camera icon in the browser address bar and set it to Allow
- Refresh the page and try again

**"No face detected in image"**
- Make sure your face is clearly visible and well lit
- Avoid strong backlight (don't sit with a window behind you)
- Move closer to the camera so your face fills the frame

**"User not found. Please register first."**
- You need to register before you can login
- Make sure you typed the username exactly as you registered it

**"Failed to connect to server"**
- Make sure the Flask backend is running (`python app.py` in the `server` folder)
- Check that it is running on port 5000

**Registration keeps failing**
- Try in a brighter environment
- Face the camera straight on, no tilting
- Make sure nothing is covering your face

---

## How It Works (Simple Explanation)

```
Register:
  You → Webcam → Capture image → Extract face data → Save to database

Login:
  You → Webcam → Capture image → Extract face data → Compare with database → Match or Deny
```

The system uses `face_recognition` (powered by dlib) to extract a 128-point face encoding from your photo. On login, it compares the new encoding against the stored one. If the distance between them is below the threshold, access is granted.

---

## Registered Users

To see all registered users, open:

```
http://localhost:5000/api/users
```
