"use client";

import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = () => {
    if (!task) return;

    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex] = task;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, task]);
    }

    setTask("");
  };

  const deleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const editTask = (index: number) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📌 Simple To-Do App</h1>

      <input
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={addTask} style={{ padding: "8px" }}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {tasks.map((t, i) => (
          <div
            key={i}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginTop: "10px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{t}</span>

            <div>
              <button onClick={() => editTask(i)} style={{ marginRight: "5px" }}>
                ✏ Edit
              </button>

              <button onClick={() => deleteTask(i)}>❌ Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}