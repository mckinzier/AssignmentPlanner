const { test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

// Use a temporary in-memory database for testing.
process.env.DB_PATH = ':memory:';

const app = require('./server');
const db = require('./database');

// Clear the database before each test.
beforeEach(() => {
  db.prepare('DELETE FROM assignments').run();
});

// Test adding an assignment.
test('POST adds a new assignment', async () => {
  const response = await request(app)
    .post('/api/assignments')
    .send({
      title: 'Research Paper',
      className: 'Modern Technologies',
      dueDate: '2026-12-20',
      priority: 'High'
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.title, 'Research Paper');
  assert.equal(response.body.className, 'Modern Technologies');
});

// Test retrieving assignments.
test('GET returns assignments', async () => {
  await request(app)
    .post('/api/assignments')
    .send({
      title: 'Network Project',
      className: 'Cybersecurity',
      priority: 'Medium'
    });

  const response = await request(app).get('/api/assignments');

  assert.equal(response.status, 200);
  assert.equal(response.body.length, 1);
  assert.equal(response.body[0].title, 'Network Project');
});

// Test updating an assignment.
test('PUT updates an assignment', async () => {
  const created = await request(app)
    .post('/api/assignments')
    .send({
      title: 'Old Title',
      className: 'Computer Science',
      priority: 'Low'
    });

  const response = await request(app)
    .put(`/api/assignments/${created.body.id}`)
    .send({
      title: 'Updated Title',
      className: 'Computer Science',
      dueDate: '2026-12-22',
      priority: 'High',
      completed: true
    });

  assert.equal(response.status, 200);

  const updated = await request(app).get('/api/assignments');

  assert.equal(updated.body[0].title, 'Updated Title');
  assert.equal(updated.body[0].completed, 1);
});

// Test deleting an assignment.
test('DELETE removes an assignment', async () => {
  const created = await request(app)
    .post('/api/assignments')
    .send({
      title: 'Delete Me',
      className: 'Testing',
      priority: 'Low'
    });

  const response = await request(app)
    .delete(`/api/assignments/${created.body.id}`);

  assert.equal(response.status, 200);

  const remaining = await request(app).get('/api/assignments');

  assert.equal(remaining.body.length, 0);
});

// Test validation.
test('POST rejects assignments without a title', async () => {
  const response = await request(app)
    .post('/api/assignments')
    .send({
      className: 'Testing'
    });

  assert.equal(response.status, 400);
});
