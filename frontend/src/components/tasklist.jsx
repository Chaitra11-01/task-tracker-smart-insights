import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/tasks';

export default function TaskList({ refreshKey, onTaskUpdated }) {
  const [tasks, setTasks] = useState([]);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      const query = new URLSearchParams({ 
        status: filterStatus, 
        priority: filterPriority 
      }).toString();
      
      try {
        const response = await fetch(`${API_URL}?${query}`);
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [filterStatus, filterPriority, refreshKey]); 

  const handleUpdate = async (id, field, value) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field]: value }),
      });

      if (response.ok) {
        onTaskUpdated(); 
      } else {
        alert('Update failed.');
      }
    } catch (error) {
      alert('Network error during update.');
    }
  };

  if (loading) return <div>Loading tasks...</div>;

  return (
    <div className="task-list-container">
      <h3>Task List</h3>
      <div className="controls">
        <label>Filter Status:
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="">All Statuses</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </label>
        <label>Filter Priority:
          <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
            <option value="">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </label>
      </div>

      <table className="task-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Priority</th>
            <th>Due Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>
                <select 
                  value={task.priority} 
                  onChange={(e) => handleUpdate(task.id, 'priority', e.target.value)}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </td>
              <td>{task.due_date}</td>
              <td>
                <select 
                  value={task.status} 
                  onChange={(e) => handleUpdate(task.id, 'status', e.target.value)}
                >
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {tasks.length === 0 && <p className="empty-message">No tasks found matching filters.</p>}
    </div>
  );
}