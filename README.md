# TaskFlow — MERN Stack Todo App

A simple and responsive Todo List application built using the MERN stack. TaskFlow helps users manage daily tasks, track their progress, and stay organized through a clean dashboard.

>>> Features

- Add new tasks
- View all tasks
- Mark tasks as completed or pending
- Delete tasks
- Filter tasks by All, Pending, and Completed
- Dashboard with task statistics
- Progress tracking
- Responsive user interface

## 🛠️ Tech Stack

**Frontend**
- React.js
- CSS
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

## 📁 Project Structure

```text
TaskFlow/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```
<img width="935" height="431" alt="Screenshot 2026-12-09 182458" src="https://github.com/user-attachments/assets/997f7b20-7522-4d95-ae7d-89d2c90370db" />

<img width="940" height="469" alt="Screenshot 2026-12-09 182513" src="https://github.com/user-attachments/assets/8b18e92a-5459-4cbb-b247-acad61f0e55a" />
<img width="283" height="422" alt="image" src="https://github.com/user-attachments/assets/245a93fa-2975-4729-87cc-c19e23af014c" />

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/saivignesh-web/To-do-list.git
```

### 2. Set up the backend

```bash
cd To-do-list/backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open another terminal:

```bash
cd To-do-list/frontend
npm install
npm install axios
npm run dev
```


Open the local URL displayed by Vite in your browser.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/todos` | Get all tasks |
| POST | `/api/todos` | Create a task |
| PUT | `/api/todos/:id` | Update task status |
| DELETE | `/api/todos/:id` | Delete a task |
