
const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Get all assignments
app.get('/api/assignments', (req, res) => {
  const assignments = db.prepare(
    'SELECT * FROM assignments ORDER BY dueDate ASC'
  ).all();

  res.json(assignments);
});

// Add a new assignment
app.post('/api/assignments', (req, res) => {
  const { title, className, dueDate, priority } = req.body;

  if (!title || !className) {
    return res.status(400).json({
      error: 'Title and class are required.'
    });
  }

  const result = db.prepare(`
    INSERT INTO assignments (title, className, dueDate, priority)
    VALUES (?, ?, ?, ?)
  `).run(title, className, dueDate || '', priority || 'Medium');

  const assignment = db.prepare(
    'SELECT * FROM assignments WHERE id = ?'
  ).get(result.lastInsertRowid);

  res.status(201).json(assignment);
});

// Edit an assignment
app.put('/api/assignments/:id', (req, res) => {
  const { title, className, dueDate, priority, completed } = req.body;

  if (!title || !className) {
    return res.status(400).json({
      error: 'Title and class are required.'
    });
  }

  const result = db.prepare(`
    UPDATE assignments
    SET title = ?, className = ?, dueDate = ?, priority = ?, completed = ?
    WHERE id = ?
  `).run(
    title,
    className,
    dueDate || '',
    priority || 'Medium',
    completed ? 1 : 0,
    req.params.id
  );

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Assignment not found.' });
  }

  res.json({ message: 'Assignment updated.' });
});

// Delete an assignment
app.delete('/api/assignments/:id', (req, res) => {
  const result = db.prepare(
    'DELETE FROM assignments WHERE id = ?'
  ).run(req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Assignment not found.' });
  }

  res.json({ message: 'Assignment deleted.' });
});

// Start the server when this file is run directly.
if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend running on port ${PORT}`);
  });
}

module.exports = app;
