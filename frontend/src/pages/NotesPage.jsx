import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function NotesPage({ theme, toggleTheme }) {
    const navigate = useNavigate();

    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [editingNoteId, setEditingNoteId] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        loadNotes();
    }, []);

    async function loadNotes() {
        try {
            const response = await api.get("/notes");
            setNotes(response.data);
        } catch (error) {
            setError("Failed to load notes. Please log in again.");
        }
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        const noteData = {
            title,
            content,
        };

        try {
            if (editingNoteId) {
                await api.put(`/notes/${editingNoteId}`, noteData);
            } else {
                await api.post("/notes", noteData);
            }

            setTitle("");
            setContent("");
            setEditingNoteId(null);

            await loadNotes();
        } catch (error) {
            setError("Failed to save note.");
        }
    }

    function startEditing(note) {
        setEditingNoteId(note.id);
        setTitle(note.title);
        setContent(note.content);
    }

    function cancelEditing() {
        setEditingNoteId(null);
        setTitle("");
        setContent("");
    }

    async function deleteNote(id) {
        try {
            await api.delete(`/notes/${id}`);
            await loadNotes();
        } catch (error) {
            setError("Failed to delete note.");
        }
    }

    function logout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return (
        <main className="app-shell">
            <aside className="sidebar">
                <div>
                    <div className="sidebar-logo">Notes</div>
                    <p className="sidebar-text">
                        A simple workspace for your personal notes.
                    </p>
                </div>

                <nav className="sidebar-nav">
                    <a className="sidebar-link active" href="#notes">
                        All notes
                    </a>
                    <a className="sidebar-link" href="#editor">
                        {editingNoteId ? "Edit note" : "New note"}
                    </a>
                </nav>

                <div className="sidebar-footer">
                    <button type="button" className="ghost-button" onClick={toggleTheme}>
                        {theme === "dark" ? "Light mode" : "Dark mode"}
                    </button>

                    <button type="button" className="danger-button" onClick={logout}>
                        Logout
                    </button>
                </div>
            </aside>

            <section className="dashboard">
                <header className="dashboard-header">
                    <div>
                        <p className="eyebrow">Personal workspace</p>
                        <h1>My Notes</h1>
                        <p className="subtitle">
                            Create, edit and organize your notes in one place.
                        </p>
                    </div>

                    <div className="stats-card">
                        <span className="stats-number">{notes.length}</span>
                        <span className="stats-label">
              {notes.length === 1 ? "note" : "notes"}
            </span>
                    </div>
                </header>

                <section id="editor" className="editor-card">
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">
                                {editingNoteId ? "Editing" : "Create"}
                            </p>
                            <h2>{editingNoteId ? "Edit note" : "Create note"}</h2>
                        </div>

                        {editingNoteId && (
                            <button
                                type="button"
                                className="ghost-button"
                                onClick={cancelEditing}
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="form">
                        <input
                            type="text"
                            placeholder="Note title"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            required
                        />

                        <textarea
                            placeholder="Write your note here..."
                            value={content}
                            onChange={(event) => setContent(event.target.value)}
                            required
                        />

                        <button type="submit">
                            {editingNoteId ? "Save changes" : "Create note"}
                        </button>
                    </form>
                </section>

                {error && <p className="error">{error}</p>}

                <section id="notes">
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">Collection</p>
                            <h2>All notes</h2>
                        </div>
                    </div>

                    <div className="notes-grid">
                        {notes.length === 0 ? (
                            <div className="note-card empty-card">
                                <h3>No notes yet</h3>
                                <p>Create your first note using the form above.</p>
                            </div>
                        ) : (
                            notes.map((note) => (
                                <article key={note.id} className="note-card">
                                    <div>
                                        <h3>{note.title}</h3>
                                        <p>{note.content}</p>
                                    </div>

                                    <div className="note-actions">
                                        <button type="button" onClick={() => startEditing(note)}>
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            className="danger-button"
                                            onClick={() => deleteNote(note.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </article>
                            ))
                        )}
                    </div>
                </section>
            </section>
        </main>
    );
}

export default NotesPage;