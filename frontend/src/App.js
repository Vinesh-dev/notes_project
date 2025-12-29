import { useEffect, useState } from "react";

function App() {
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);

  const getNotes = async () => {
    const res = await fetch("http://localhost:5000/notes");
    const data = await res.json();
    setNotes(data);
  };

  const addNote = async () => {
    await fetch("http://localhost:5000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content })
    });
    setContent("");
    getNotes();
  };

  const deleteNote = async (id) => {
    await fetch(`http://localhost:5000/notes/${id}`, {
      method: "DELETE"
    });
    getNotes();
  };

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notepad</h2>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="4"
        cols="50"
      />

      <br />
      <button onClick={addNote}>Save</button>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.content}
            <button onClick={() => deleteNote(note.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
