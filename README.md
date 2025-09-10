# 📌 Portfolio CMS (React + Node.js + MongoDB)

A simple **Portfolio CMS** where you can manage your profile and projects using a custom **Node.js backend** and a **React (Vite) frontend**.  
Includes:
- **Public Portfolio Page** → displays About info + Projects.  
- **Admin Panel** → full CRUD (Create, Read, Update, Delete) for managing content.  

---

## 🚀 Tech Stack
- **Frontend:** React + Vite + Axios + React Router  
- **Backend:** Node.js + Express + MongoDB (Mongoose)  
- **Database:** MongoDB (local or Atlas)  

---

## 📂 Project Structure
portfolio-cms/
├── backend/ # Node.js + Express + MongoDB
└── frontend/ # Vite + React

yaml
Copy code

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone <your-repo-url>
cd portfolio-cms
2️⃣ Backend Setup
bash
Copy code
cd backend
npm install
Run MongoDB (local):

bash
Copy code
mongod
Start backend:

bash
Copy code
node server.js
Backend will run at → http://localhost:5000

3️⃣ Frontend Setup
bash
Copy code
cd frontend
npm install
npm run dev
Frontend will run at → http://localhost:5173

🔗 API Routes
About
Method	Endpoint	Description
GET	/api/about	Get About info
POST	/api/about	Create/Replace About
PUT	/api/about	Update About info

Example body:

json
Copy code
{
  "name": "Akriti Sharma",
  "bio": "Full Stack MERN Developer",
  "profileImage": "https://i.pravatar.cc/150"
}
Projects
Method	Endpoint	Description
GET	/api/projects	Get all projects
POST	/api/projects	Add a new project
PUT	/api/projects/:id	Update project by ID
DELETE	/api/projects/:id	Delete project by ID

Example body:

json
Copy code
{
  "title": "Expense Tracker",
  "description": "Track daily expenses with charts",
  "link": "https://github.com/akriti/expense-tracker"
}
🎨 Features
Admin Panel (/admin) → manage About info + Projects (CRUD).

Portfolio Page (/) → public-facing portfolio view.

Data is stored in MongoDB.

API + Frontend fully connected.

🚀 Deployment
Backend (Node.js) → Render / Railway

Frontend (Vite) → Netlify / Vercel

Update API URL in frontend (Admin.jsx + Portfolio.jsx) to your deployed backend.

✨ Demo Workflow
Visit /admin → Add About info + Projects.

Visit / → See your public portfolio.

Update or Delete projects → changes appear instantly.
