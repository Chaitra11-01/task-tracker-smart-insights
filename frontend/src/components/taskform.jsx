// frontend/src/components/TaskForm.jsx

import React, { useState } from 'react';

const API_URL = 'http://localhost:5000/tasks';

export default function TaskForm({ onTaskCreated }) {
  const [task, setTask] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    due_date: new Date().toISOString().substring(0, 10), // Default to today
  });

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
      });

      if (response.ok) {
        alert('Task added!');
        setTask({ title: '', description: '', priority: 'Medium', due_date: task.due_date }); // Clear form
        onTaskCreated(); // Trigger parent to refresh list/insights
      } else {
        const errorData = await response.json();
        alert(`Failed to add task: ${errorData.error}`);
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Network error. Check if the backend is running.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h3>Create New Task</h3>
      <input
        name="title"
        value={task.title}
        onChange={handleChange}
        placeholder="Task Title (Required)"
        required
      />
      <textarea
        name="description"
        value={task.description}
        onChange={handleChange}
        placeholder="Description"
      />
      <div className="form-row">
        <label>Priority:
          <select name="priority" value={task.priority} onChange={handleChange}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>
        <label>Due Date:
          <input name="due_date" type="date" value={task.due_date} onChange={handleChange} required />
        </label>
      </div>
      <button type="submit">Add Task</button>
    </form>
  );
}