
import React, { useEffect, useState } from 'react';

const API = 'https://assignment-planner-api-362039929257.us-central1.run.app/api/assignments';

const emptyForm = {
  title: '',
  className: '',
  dueDate: '',
  priority: 'Medium'
};

function App() {
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [classFilter, setClassFilter] = useState('All');
  const [sortBy, setSortBy] = useState('dueDate');
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');

  // Load assignments from the backend.
  async function loadAssignments() {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error('Could not load assignments.');
      }

      setAssignments(await response.json());
      setError('');
    } catch {
      setError('Could not connect to the server. Make sure the backend is running.');
    }
  }

  useEffect(() => {
    loadAssignments();
  }, []);

  // Update the form when the user types.
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  // Add a new assignment or save an edit.
  async function handleSubmit(e) {
    e.preventDefault();

    const url = editingId ? `${API}/${editingId}` : API;

    try {
      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          completed: editingId
            ? assignments.find(item => item.id === editingId)?.completed
            : false
        })
      });

      if (!response.ok) {
        throw new Error('Could not save assignment.');
      }

      setForm(emptyForm);
      setEditingId(null);
      setError('');
      await loadAssignments();
    } catch {
      setError('Could not save the assignment.');
    }
  }

  // Load an assignment into the form for editing.
  function editAssignment(item) {
    setForm({
      title: item.title,
      className: item.className,
      dueDate: item.dueDate || '',
      priority: item.priority
    });

    setEditingId(item.id);
  }

  // Delete an assignment.
  async function deleteAssignment(id) {
    if (!window.confirm('Are you sure you want to delete this assignment?')) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Could not delete assignment.');
      }

      await loadAssignments();
    } catch {
      setError('Could not delete the assignment.');
    }
  }

  // Mark an assignment complete or incomplete.
  async function toggleComplete(item) {
    try {
      const response = await fetch(`${API}/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...item,
          completed: !item.completed
        })
      });

      if (!response.ok) {
        throw new Error('Could not update assignment.');
      }

      await loadAssignments();
    } catch {
      setError('Could not update assignment status.');
    }
  }

  // Get the available classes for the filter.
  const classes = [
    'All',
    ...new Set(assignments.map(item => item.className))
  ];

  // Filter and sort assignments.
  const displayedAssignments = assignments
    .filter(item => {
      const matchesClass =
        classFilter === 'All' || item.className === classFilter;

      const searchText = searchQuery.trim().toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchText) ||
        item.className.toLowerCase().includes(searchText);

      return matchesClass && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = { High: 1, Medium: 2, Low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }

      return (a.dueDate || '9999').localeCompare(b.dueDate || '9999');
    });

  const completedCount = assignments.filter(
    item => item.completed
  ).length;

  return (
    <main className="container">
      <header>
        <h1>Assignment Planner</h1>
        <p>Keep track of your assignments and deadlines.</p>
      </header>

      <section className="stats">
        <div className="stat-card">
          <h2>{assignments.length}</h2>
          <p>Total Assignments</p>
        </div>

        <div className="stat-card">
          <h2>{completedCount}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <h2>{assignments.length - completedCount}</h2>
          <p>Remaining</p>
        </div>
      </section>

      <section className="form-section">
        <h2>{editingId ? 'Edit Assignment' : 'Add Assignment'}</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Assignment name"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            name="className"
            placeholder="Class"
            value={form.className}
            onChange={handleChange}
            required
          />

          <label htmlFor="dueDate">Due Date</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
          />

          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <button type="submit">
            {editingId ? 'Save Changes' : 'Add Assignment'}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-button"
              onClick={() => {
                setForm(emptyForm);
                setEditingId(null);
              }}
            >
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      {error && <p className="error">{error}</p>}

      <section className="assignment-section">
        <h2>My Assignments</h2>

        <div className="filters">
          <label>
            Search:
            <input
              type="search"
              placeholder="Search assignments or classes..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </label>

          <label>
            Class:
            <select
              value={classFilter}
              onChange={e => setClassFilter(e.target.value)}
            >
              {classes.map(className => (
                <option key={className} value={className}>
                  {className}
                </option>
              ))}
            </select>
          </label>

          <label>
            Sort by:
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
            </select>
          </label>
        </div>

        {displayedAssignments.length === 0 ? (
          <p className="empty-message">
            {searchQuery.trim() || classFilter !== 'All'
              ? 'No assignments match your search or filters.'
              : 'No assignments yet. Add one above!'}
          </p>
        ) : (
          displayedAssignments.map(item => (
            <article className="assignment" key={item.id}>
              <div className="assignment-info">
                <h3 className={item.completed ? 'completed' : ''}>
                  {item.title}
                </h3>

                <p>{item.className}</p>
                <p>Due: {item.dueDate || 'No date set'}</p>
                <span className={`priority ${item.priority.toLowerCase()}`}>
                  {item.priority} Priority
                </span>
              </div>

              <div className="actions">
                <button onClick={() => toggleComplete(item)}>
                  {item.completed ? 'Undo' : 'Complete'}
                </button>

                <button onClick={() => editAssignment(item)}>
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => deleteAssignment(item.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default App;
