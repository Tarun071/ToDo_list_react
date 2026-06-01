import React, { useState } from "react";
import "../App.css";

function Home() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [search, setSearch] = useState("");

  function addTask() {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      title: task.trim(),
    };

    setList([...list, newTask]);
    setTask("");
  }

  function deleteTask(id) {
    setList(list.filter((item) => item.id !== id));
  }

  const filteredTasks = list.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Task Manager</h2>

      <input
        className="search-input"
        type="text"
        placeholder="Search Task"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="task-input-group">
        <input
          className="task-input"
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />

        <button className="add-btn" onClick={addTask}>
          Add Task
        </button>
      </div>

      <p className="task-count">
        Total Tasks: {filteredTasks.length}
      </p>

      <ol className="task-list">
        {filteredTasks.map((item) => (
          <li className="task-item" key={item.id}>
            <span className="task-title">{item.title}</span>

            <button
              className="delete-btn"
              onClick={() => deleteTask(item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Home;