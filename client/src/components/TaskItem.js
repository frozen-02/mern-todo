import React from "react";

const TaskItem = ({ task, onDelete, onEdit, onToggle }) => {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-left">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          title={task.completed ? "Mark as pending" : "Mark as completed"}
        />
        <div className="task-content">
          <p className={`task-title ${task.completed ? "strikethrough" : ""}`}>
            {task.title}
          </p>
          {task.description && (
            <p className="task-desc">{task.description}</p>
          )}
          <p className="task-date">Added: {formatDate(task.createdAt)}</p>
        </div>
      </div>

      <div className="task-right">
        <span className={`task-status ${task.completed ? "status-done" : "status-pending"}`}>
          {task.completed ? "Done" : "Pending"}
        </span>
        <button className="btn btn-edit" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-delete" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
