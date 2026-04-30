import React, { useState, useEffect } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

const API = "/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setTasks(res.data);
      setError("");
    } catch (err) {
      setError("Could not connect to server. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create task
  const handleCreate = async (data) => {
    try {
      const res = await axios.post(API, data);
      setTasks([res.data, ...tasks]);
    } catch (err) {
      setError("Failed to add task.");
    }
  };

  // Update task
  const handleUpdate = async (data) => {
    try {
      const res = await axios.put(`${API}/${editingTask._id}`, data);
      setTasks(tasks.map((t) => (t._id === editingTask._id ? res.data : t)));
      setEditingTask(null);
    } catch (err) {
      setError("Failed to update task.");
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      setError("Failed to delete task.");
    }
  };

  // Toggle completed
  const handleToggle = async (task) => {
    try {
      const res = await axios.put(`${API}/${task._id}`, {
        title: task.title,
        description: task.description,
        completed: !task.completed,
      });
      setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)));
    } catch (err) {
      setError("Failed to update task status.");
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "pending") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">To-Do Manager</h1>
          <p className="app-subtitle">Cloud-Based Task Management</p>
        </div>
      </header>

      <div className="container main-container">
        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-num">{tasks.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-num pending-color">{pendingCount}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-item">
            <span className="stat-num done-color">{completedCount}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        {/* Form */}
        <TaskForm
          onSubmit={editingTask ? handleUpdate : handleCreate}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        {/* Error */}
        {error && <div className="error-banner">{error}</div>}

        {/* Filter */}
        <div className="filter-bar">
          {["all", "pending", "completed"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
          <span className="filter-count">{filteredTasks.length} task(s)</span>
        </div>

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          loading={loading}
          onDelete={handleDelete}
          onEdit={setEditingTask}
          onToggle={handleToggle}
        />
      </div>
    </div>
  );
}

export default App;
