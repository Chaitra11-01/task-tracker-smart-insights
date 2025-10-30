const Database = require('better-sqlite3');
const db = new Database('tasks.db', { verbose: console.log });

const initDb = () => {
    const createTableSQL = `
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            priority TEXT NOT NULL CHECK(priority IN ('Low', 'Medium', 'High')),
            due_date TEXT NOT NULL, -- YYYY-MM-DD format
            status TEXT NOT NULL CHECK(status IN ('To Do', 'In Progress', 'Done')),
            created_at TEXT DEFAULT (datetime('now', 'localtime'))
        );
        CREATE INDEX IF NOT EXISTS idx_task_status ON tasks (status);
        CREATE INDEX IF NOT EXISTS idx_task_priority ON tasks (priority);
        CREATE INDEX IF NOT EXISTS idx_task_due_date ON tasks (due_date);
    `;
    db.exec(createTableSQL);
    console.log('Database initialized and table is ready.');
};

initDb();
module.exports = db;