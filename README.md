# Student Speaking Assessment Report

A MERN-stack based functional prototype for a Student Speaking Assessment Report Page.
This project displays interactive charts and score breakdowns for student assessments.

## 🚀 How to Run the Project

This project consists of a **Backend** (Node/Express) and a **Frontend** (React/Vite).

### Prerequisites

- Node.js installed on your machine.

### Step 1: Start the Backend

The backend runs on port `5000` and serves the mock score data.

1. Open a terminal.
2. Navigate to the backend folder:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Step 2: Start the Frontend

The frontend runs on port `5173` (typically) and displays the UI.

1. Open a **new** terminal.
2. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the application:
   ```bash
   npm run dev
   ```
5. Open the link shown in the terminal (usually `http://localhost:5173`) in your browser.

---

## 📂 Where Scores are Stored (Backend Logic)

As per **Option 1** of the assignment requirements, the data is stored in an **in-memory object** on the backend server.

- **File**: `backend/server.js`
- **Data Object**: `studentData` variable.

You can modify the values in `backend/server.js` and save the file to see the frontend update automatically (thanks to `nodemon`).

Example Data Structure:

```json
{
  "studentId": "a497b39391",
  "overallScore": 7,
  "skills": {
    "pronunciation": 7.5,
    "fluency": 6.5,
    "vocabulary": 7.0,
    "grammar": 7.0
  }
}
```

---

## 🧠 Feedback Logic

The feedback displayed on the report page is **dynamic** based on the `overallScore`.
The logic can be found in `frontend/src/App.jsx` inside the `getFeedback` function.

**Rules:**

- **Score ≥ 8**: "Excellent performance with strong control." (Green)
- **Score ≥ 6**: "Good performance with minor inaccuracies." (Yellow/Amber)
- **Score < 6**: "Needs improvement. Practice more." (Red)

---

## 🛠️ Tech Stack Used

- **Frontend**: React (Vite), Chart.js (for Radar/Doughnut charts), Framer Motion (Animations), Lucide React (Icons), Vanilla CSS (Glassmorphism UI).
- **Backend**: Node.js, Express.js.
