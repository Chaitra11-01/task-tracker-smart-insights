const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
    try {
        const totalOpen = db.prepare(`SELECT COUNT(*) AS count FROM tasks WHERE status != 'Done'`).get().count;

        const priorityCounts = db.prepare(
            `SELECT priority, COUNT(*) AS count 
             FROM tasks 
             WHERE status != 'Done' 
             GROUP BY priority 
             ORDER BY count DESC`
        ).all();

        const dueSoon = db.prepare(
            `SELECT COUNT(*) AS count 
             FROM tasks 
             WHERE status != 'Done' 
             AND due_date BETWEEN date('now') AND date('now', '+7 days')`
        ).get().count;
        
        const dominatingPriority = priorityCounts.length > 0 ? priorityCounts[0].priority : 'N/A';
        
        if (totalOpen === 0) {
            summary = "Great job! You have no open tasks. Enjoy your break!";
        } else {
          
            const priorityPart = (dominatingPriority !== 'N/A') 
                ? `They are **mostly ${dominatingPriority}** priority` 
                : 'They have a balanced priority distribution';
            
            const duePart = (dueSoon > 0) 
                ? `with **${dueSoon} tasks** due in the next week` 
                : 'and nothing critical due in the next week';

           
            const isVeryBusy = totalOpen > 5 && dueSoon >= totalOpen * 0.4;

            summary = `You currently have **${totalOpen} open tasks**. ${priorityPart}, ${duePart}.`;
            
            if (isVeryBusy) {
                summary += ` **Heads up!** The week looks extremely busy!`;
            } else if (dominatingPriority === 'High') {
                summary += ` Focus on tackling those High priority items first.`;
            }
        }

        res.json({
            totalOpenTasks: totalOpen,
            priorityDistribution: priorityCounts,
            dueSoonCount: dueSoon,
            dominatingPriority: dominatingPriority,
            summary: summary 
        });

    } catch (error) {
        console.error("Insights error:", error);
        res.status(500).json({ error: 'Failed to compute insights.' });
    }
});

module.exports = router;