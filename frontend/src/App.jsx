// frontend/src/App.jsx

import React, { useState } from 'react';
import TaskForm from './components/taskform';
import TaskList from './components/tasklist';
import InsightsPanel from './components/insightspanel';

function App() {
  const [refreshKey, setRefreshKey] = useState(0); 

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <h1>Mini Task Tracker with Smart Insights</h1>
      
      <div className="top-section">
        <TaskForm onTaskCreated={handleRefresh} />
        <InsightsPanel refreshKey={refreshKey} />
      </div>

      <hr />

      <TaskList 
        refreshKey={refreshKey} 
        onTaskUpdated={handleRefresh} 
      />
    </div>
  );
}

export default App;