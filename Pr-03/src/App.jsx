import React, { useRef, useState } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");

  const taskRef = useRef(null);
  const priorityRef = useRef(null);

  const handleAddOrUpdateTask = (e) => {
    e.preventDefault();
    const name = taskRef.current.value.trim();
    const priority = priorityRef.current.value;

    if (!name || !priority) return alert("Fill all fields!");

    if (editMode) {
      setTasks(
        tasks.map((t) => (t.id === editId ? { ...t, name, priority } : t))
      );
      setEditMode(false);
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), name, priority }]);
    }

    taskRef.current.value = "";
    priorityRef.current.value = "";
  };

  const handleDelete = (id) =>
    setTasks(tasks.filter((t) => t.id !== id));

  const handleEdit = (task) => {
    taskRef.current.value = task.name;
    priorityRef.current.value = task.priority;
    setEditMode(true);
    setEditId(task.id);
  };

  const displayedTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.priority === filter);

  const getPriorityLabel = (p) =>
    p === "1" ? "High" : p === "2" ? "Medium" : "Low";

  const getPriorityClass = (p) =>
    p === "1" ? "high" : p === "2" ? "medium" : "low";

  return (
    <div className="app">
      <h1 className="title">TaskFlow ⚡</h1>

      {/* ✅ FILTER OUTSIDE */}
      <div className="filter-top">
        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Tasks</option>
          <option value="1">High</option>
          <option value="2">Medium</option>
          <option value="3">Low</option>
        </select>
      </div>

      <div className="card">
        <form onSubmit={handleAddOrUpdateTask} className="form">
          <input ref={taskRef} placeholder="What needs to be done?" />

          <select ref={priorityRef}>
            <option value="">Priority</option>
            <option value="1">High</option>
            <option value="2">Medium</option>
            <option value="3">Low</option>
          </select>

          <button>{editMode ? "Update Task" : "Add Task"}</button>
        </form>
      </div>

      <div className="task-list">
        {displayedTasks.length === 0 ? (
          <p className="empty">No tasks yet 🚀</p>
        ) : (
          displayedTasks.map((task) => (
            <div className={`task ${getPriorityClass(task.priority)}`} key={task.id}>
              <div>
                <h3>{task.name}</h3>
                <span>{getPriorityLabel(task.priority)}</span>
              </div>

              <div className="actions">
                <button onClick={() => handleEdit(task)}>✏️</button>
                <button onClick={() => handleDelete(task.id)}>🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}