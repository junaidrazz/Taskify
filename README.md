# Taskify – Task Management System

A full-stack MERN Task Management System that helps users organize and manage their tasks efficiently.

## Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- Tailwind CSS
- React Router DOM

## Features

- Dashboard with task statistics.
- Create new tasks.
- View all tasks.
- Edit existing tasks.
- Delete tasks with confirmation.
- Set task priority (Low, Medium, High).
- Set task status (Pending, In Progress, Completed).
- Add task descriptions and due dates.
- Search tasks by title.
- Filter tasks by priority and status.
- Sort tasks by creation date and due date.
- View completed tasks separately.
- Responsive user interface.
- Frontend and backend integration.

## Project Structure

```text
Task_Management_system/
│
├── Backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── component/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/junaidrazz/Taskify.git
cd Taskify
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
PORT=5000
MONGODB_URL=mongodb://127.0.0.1:27017/task_management_system
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file inside the Frontend folder:

```env
VITE_SERVER_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

## Local Development URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Author

Junaid Raza