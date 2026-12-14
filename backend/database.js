
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Store the database in a persistent data folder when deployed.
const dbPath = process.env.DB_PATH || path.join(__dirname, 'assignments.db');

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);

// Create the assignments table if it does not exist.
db.exec(`
  CREATE TABLE IF NOT EXISTS assignments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    className TEXT NOT NULL,
    dueDate TEXT,
    priority TEXT DEFAULT 'Medium',
    completed INTEGER DEFAULT 0
  )
`);

module.exports = db;
