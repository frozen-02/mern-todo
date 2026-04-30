# To-Do Manager — MERN Stack

Cloud-Based To-Do List Manager built with MongoDB, Express.js, React.js, and Node.js.

## 📁 Project Structure

```
todo-manager/
├── server/
│   ├── config/db.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── controllers/taskController.js
│   └── server.js
├── client/
│   ├── public/index.html
│   ├── src/
│   │   ├── components/TaskForm.js
│   │   ├── components/TaskList.js
│   │   ├── components/TaskItem.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── package.json
└── .env
```

## ⚙️ Setup

### 1. Configure .env
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/todomanager
PORT=3000
```

### 2. Install & Build
```bash
npm install
cd client && npm install
cd ..
npm run build
```

### 3. Start
```bash
node server/server.js
```

Visit: `http://localhost:3000` or `http://<ec2-public-ip>:3000`

## 🔌 API Reference

| Method | Endpoint         | Description     |
|--------|------------------|-----------------|
| GET    | /api/tasks       | Get all tasks   |
| POST   | /api/tasks       | Create task     |
| PUT    | /api/tasks/:id   | Update task     |
| DELETE | /api/tasks/:id   | Delete task     |

## 🚀 AWS EC2 Deployment

1. Launch EC2 (Ubuntu), open port 3000 in Security Group
2. SSH in and install Node.js
3. Clone repo and follow Setup steps above
4. Access via `http://<public-ip>:3000`
