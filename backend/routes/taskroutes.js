const express = require('express');
const router = express.Router();
const db = require('../db');
const isValid = (value, allowed) => allowed.includes(value);
router.post('/', (req, res) => {
    const { title, description, priority, due_date } = req.body;
    if (!title || !priority || !due_date || !isValid(priority, ['Low', 'Medium', 'High'])) {
        return res.status(400).json({ error: 'Missing or invalid input.' });
    }

    try {
        const info = db.prepare(
            `INSERT INTO tasks (title, description, priority, due_date, status) VALUES (?, ?, ?, ?, 'To Do')`
        ).run(title, description, priority, due_date);
        
        res.status(201).json({ id: info.lastInsertRowid, message: 'Task created.' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create task.' });
    }
});

router.get('/', (req, res) => {
    const { status, priority } = req.query;
    let query = 'SELECT * FROM tasks WHERE 1=1';
    const params = [];

    if (status) {
        query += ' AND status = ?';
        params.push(status);
    }
    if (priority) {
        query += ' AND priority = ?';
        params.push(priority);
    }
    query += ' ORDER BY due_date ASC, priority DESC';
    try {
        const tasks = db.prepare(query).all(params);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve tasks.' });
    }
});

router.patch('/:id', (req, res) => {
    const { id } = req.params;
    const { status, priority } = req.body;
    if (!status && !priority) {
        return res.status(400).json({ error: 'Must provide status or priority to update.' });
    }

    let setClauses = [];
    const params = [];
    if (status && isValid(status, ['To Do', 'In Progress', 'Done'])) {
        setClauses.push('status = ?');
        params.push(status);
    }
    if (priority && isValid(priority, ['Low', 'Medium', 'High'])) {
        setClauses.push('priority = ?');
        params.push(priority);
    }
    if (setClauses.length === 0) {
        return res.status(400).json({ error: 'Invalid values provided for update.' });
    }
    const query = `UPDATE tasks SET ${setClauses.join(', ')} WHERE id = ?`;
    params.push(id);

    try {
        const info = db.prepare(query).run(params);
        if (info.changes === 0) {
            return res.status(404).json({ error: 'Task not found or no changes made.' });
        }
        res.json({ message: 'Task updated successfully.' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update task.' });
    }
});

module.exports = router;