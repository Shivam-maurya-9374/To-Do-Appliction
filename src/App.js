import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // Load theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedTheme);
  }, []);

  // Save theme preference
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Add or update task
  const addTask = () => {
    if (newTask.trim() === "") return;
    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex].text = newTask;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, { text: newTask, completed: false }]);
    }
    setNewTask("");
  };

  // Delete task
  const deleteTask = (index) => {
    const filtered = tasks.filter((_, i) => i !== index);
    setTasks(filtered);
  };

  // Toggle complete
  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  // Edit task
  const editTask = (index) => {
    setNewTask(tasks[index].text);
    setEditIndex(index);
  };

  // Theme toggle
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="header">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3> To-Do App</h3>
        </motion.h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <motion.div
        className="input-section"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <input
          type="text"
          placeholder="Enter your task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>
          {editIndex !== null ? "Update ✨" : "Add ➕"}
        </button>
      </motion.div>

      <ul className="task-list">
        <AnimatePresence>
          {tasks.map((task, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className={task.completed ? "completed" : ""}
            >
              <span onClick={() => toggleComplete(index)}>{task.text}</span>
              <div className="actions">
                <button className="edit" onClick={() => editTask(index)}>
                  ✏️
                </button>
                <button className="delete" onClick={() => deleteTask(index)}>
                  🗑️
                </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {tasks.length === 0 && (
        <motion.p
          className="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          No tasks yet! Add one above 😊
        </motion.p>
      )}
    </div>
  );
}

export default App;
