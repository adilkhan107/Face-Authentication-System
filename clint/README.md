# Face Authentication System

A full-stack face recognition app built with React + TypeScript (frontend) and Python Flask (backend). Users register with their face via webcam and authenticate using face matching powered by `face_recognition` and `dlib`. User data is stored in a SQLite database.

---

## Project Structure

```
├── clint/          # React + TypeScript + Vite frontend
└── server/         # Python Flask backend
```

---

## Tech Stack

**Frontend**
- React 19 + TypeScript
- Vite
- Tailwind CSS
- React Router DOM

**Backend**
- Python Flask
- face_recognition + dlib
- OpenCV
- SQLite (via Python sqlite3)

---

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.12
- dlib (pre-built wheel for Windows — see below)

### 1. Install Python dependencies

```bash
# Install pre-built dlib for Python 3.12 on Windows
pip install https://github.com/z-mahmud22/Dlib_Windows_Python3.x/raw/main/dlib-19.24.99-cp312-cp312-win_amd64.whl

# Install remaining dependencies
pip install face-recognition flask flask-cors opencv-python pillow
```

### 2. Run the Flask backend

```bash
cd server
python app.py
```

Server runs on `http://localhost:5000`

### 3. Run the React frontend

```bash
cd clint
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` (or `5174` if port is taken)

---

## How to Use

### Register
1. Open the app in your browser
2. Go to **Register**
3. Enter a username (min 3 characters)
4. Click **Open Camera** and allow camera access
5. Position your face clearly in the frame
6. Click **Capture**

### Login
1. Go to **Login**
2. Enter your registered username
3. Click **Start Authentication**
4. Look at the camera and click **Start Authentication** to capture
5. If your face matches, you're in

### Tips for best results
- Good lighting — light source in front of you, not behind
- Face the camera straight on
- Be close enough so your face fills at least 1/3 of the frame

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/register` | Register user with face image |
| POST | `/api/login` | Authenticate user with face image |
| GET | `/api/users` | List all registered users |

---

## Database

User face encodings are stored in `server/face_auth.db` (SQLite). The `users` table holds username, face encoding (binary), and registration timestamp.
