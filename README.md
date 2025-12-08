# Tutor Class Support System 
A web-based platform designed to support students, tutors, and department coordinators in managing class activities.

The system streamlines:
- Class assignment distribution
- Class report submission
- Enrollment coordination
- Tutor performance tracking
- End-of-class updates and administrative workflows
- This project consists of two main components:

**Backend** — FastAPI (Python)
**Frontend** — Vite + React.js

The project is structured as:

/backend   → FastAPI application
/frontend  → Vite + ReactJS application

## 🚀 Features
## 👨‍🏫 For Tutors
- Submit class reports
- View assigned classes
- Update class status

## 🎓 For Students
- View course details
- Access assigned tutors
- Receive updates on class status

🏢 For Coordinators

Manage class assignments

Approve/Reject tutor reports

Complete classes and update records

📂 Project Structure
/backend
    ├── app/
    ├── routers/
    ├── services/
    ├── models/
    └── main.py

/frontend
    ├── src/
    ├── components/
    ├── pages/
    └── main.jsx

🛠️ Installation & Setup

Follow the steps below to run the system locally.

1️⃣ Clone the Repository
git clone https://github.com/your-username/tutor-class-support-system.git
cd tutor-class-support-system

2️⃣ Backend Setup (FastAPI)
📁 Navigate to the backend directory
cd backend

▶️ Create & activate virtual environment (recommended)
python -m venv venv
source venv/bin/activate   # Mac/Linux
venv\Scripts\activate      # Windows

📦 Install dependencies
pip install -r requirements.txt

▶️ Run the FastAPI server
uvicorn main:app --reload


The backend will start at:

http://localhost:8000


Interactive API docs:

http://localhost:8000/docs

3️⃣ Frontend Setup (Vite + React)
📁 Navigate to frontend
cd ../frontend

📦 Install node dependencies
npm install

▶️ Run the dev server
npm run dev


This starts the Vite development server at:

http://localhost:5173

🔧 Environment Variables

Create a .env file in:

/backend for Python environment variables

/frontend for Vite API URLs

Typical for frontend:

VITE_API_URL=http://localhost:8000

🧪 Testing (Optional)

Backend tests:

pytest


Frontend tests:

npm run test

📜 License

This project is licensed under the MIT License.
Feel free to modify and reuse the code for educational or organizational purposes.

🤝 Contributing

Pull requests are welcome!
If you want new features or see bugs, feel free to open an issue.
