# 📝 To-Do List Web Application

A simple and efficient **To-Do List web application** built using the **MERN stack**. The application allows users to create, manage, complete, and delete tasks through a clean and responsive interface.

This project demonstrates **full-stack web development** using React.js for the frontend, Node.js and Express.js for the backend, and MongoDB for persistent task storage.

## 🚀 Features

* ➕ Add new tasks
* 🗑️ Delete tasks
* ✅ Mark tasks as completed
* ✏️ Manage tasks easily
* 📱 Responsive and clean user interface
* 🔄 Real-time task updates without page refresh
* 🌐 RESTful API built with Express.js
* 💾 Persistent task storage using MongoDB
* ⚡ Fast frontend-backend communication using Axios

## 🛠️ Tech Stack

### Frontend

* **React.js**
* **React Hooks**
* **Axios**
* HTML5
* CSS3

### Backend

* **Node.js**
* **Express.js**
* REST API

### Database

* **MongoDB**
* **Mongoose**

## 📂 Project Structure

```text
todo-list/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
cd todo-list
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm start
```

The backend will run on:

```text
http://localhost:5000
```

### 3. Setup the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The React application will run on:

```text
http://localhost:3000
```

## 🔄 Application Workflow

```text
User
  ↓
React.js Frontend
  ↓
Axios API Requests
  ↓
Express.js / Node.js Backend
  ↓
Mongoose
  ↓
MongoDB
  ↓
Response
  ↓
React UI Updates
```

## 🔌 REST API Operations

| Method   | Endpoint         | Description            |
| -------- | ---------------- | ---------------------- |
| `GET`    | `/api/tasks`     | Fetch all tasks        |
| `POST`   | `/api/tasks`     | Add a new task         |
| `PUT`    | `/api/tasks/:id` | Update/complete a task |
| `DELETE` | `/api/tasks/:id` | Delete a task          |

## 📸 Application Features

The application provides a simple interface where users can:

1. Enter a new task.
2. Add the task to the list.
3. Mark the task as completed.
4. Delete unwanted tasks.
5. View updated task information without refreshing the page.

## 🎯 Learning Outcomes

Through this project, the following concepts are demonstrated:

* React component development
* React Hooks
* REST API development
* CRUD operations
* Axios API integration
* Express.js routing
* Node.js backend development
* MongoDB database operations
* Mongoose schema and model creation
* Frontend-backend integration
* Responsive web development

## 🔮 Future Enhancements

* 🔐 User authentication and authorization
* 📅 Task due dates and reminders
* 🏷️ Task categories and priorities
* 🔍 Search and filter tasks
* 🌙 Dark mode
* 📊 Task completion statistics
* ☁️ Deployment using cloud platforms

## 👩‍💻 Author

**Pavithra Lakshmi Addepalli**

Computer Science and Engineering Student

* GitHub: `https://github.com/addepallipavithralakshmi`

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.
