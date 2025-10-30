// frontend/src/components/InsightsPanel.jsx

import React, { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/insights';

export default function InsightsPanel({ refreshKey }) {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setInsights(data);
      } catch (error) {
        console.error('Failed to fetch insights:', error);
        setInsights(null);
      } finally {
        setLoading(false);
      }
    };
    fetchInsights();
  }, [refreshKey]);

  if (loading) return <div className="insights-panel">Loading Insights...</div>;
  if (!insights) return <div className="insights-panel error">Failed to load insights.</div>;

  return (
    <div className="insights-panel">
      <h3>Smart Insights</h3>
      <div 
        className="summary-text" 
        dangerouslySetInnerHTML={{ __html: insights.summary.replace(/\*\*/g, '<b>') }} 
      />
      <div className="metrics">
        <span><b>Open:</b> {insights.totalOpenTasks}</span>
        <span><b>Due Soon:</b> {insights.dueSoonCount}</span>
        <span><b>Dominates:</b> {insights.dominatingPriority}</span>
      </div>
    </div>
  );
}