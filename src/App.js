import React, { useState, useEffect } from 'react';

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('Low');


  const fetchNotes = () => {
    fetch('http://localhost:5000/notes')
      .then(res => res.json())
      .then(data => setNotes(data));
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    if (!text) return;

    await fetch('http://localhost:5000/note', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, priority })
    });

    setText('');
    fetchNotes(); // ✅ refresh UI
  };

  const deleteNote = async (id) => {
    await fetch(`http://localhost:5000/note/${id}`, {
      method: 'DELETE'
    });

    fetchNotes();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Smart Notes</h1>

      {/* Input Section */}
      <div style={styles.inputRow}>
        <input
          style={styles.input}
          placeholder="Enter note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <select
          style={styles.select}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button style={styles.button} onClick={addNote}>
          Add
        </button>
      </div>

      {/* Notes List */}
      <div style={styles.list}>
        {notes.length === 0 ? (
          <p style={{ color: '#777' }}>No notes yet...</p>
        ) : (
          notes.map(note => (
            <div key={note._id} style={styles.card}>
              <div>
                <div style={styles.text}>{note.text}</div>
                <div style={styles.priority}>{note.priority}</div>
              </div>

              <button
                style={styles.deleteBtn}
                onClick={() => deleteNote(note._id)}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '50px auto',
    fontFamily: 'Arial',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  inputRow: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    flex: 1,
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px',
  },
  select: {
    padding: '10px',
  },
  button: {
    padding: '10px 15px',
    background: '#333',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  card: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px',
    border: '1px solid #eee',
    borderRadius: '6px',
    background: '#fafafa',
  },
  text: {
    fontWeight: 'bold',
  },
  priority: {
    fontSize: '12px',
    color: '#666',
  },
  deleteBtn: {
    background: 'red',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '5px 10px',
    cursor: 'pointer',
  },
};

export default App;