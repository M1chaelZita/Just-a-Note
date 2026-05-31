import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function NotesPage() {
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
        <main className="page">
            <header className="page-header">
                <h1>My Notes</h1>
                <button type="button" onClick={logout}>
                    Logout
                </button>
            </header>

            <form onSubmit={handleSubmit} className="form">
                <h2>{editingNoteId ? "Edit note" : "Create note"}</h2>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />

                <textarea
                    placeholder="Content"
                    value={content}
                    onChange={(event) => setContent(event.target.value)}
                    required
                />

                <button type="submit">
                    {editingNoteId ? "Save changes" : "Create note"}
                </button>

                {editingNoteId && (
                    <button type="button" onClick={cancelEditing}>
                        Cancel
                    </button>
                )}
            </form>

            {error && <p className="error">{error}</p>}

            <section className="notes-list">
                {notes.length === 0 ? (
                    <p>No notes yet.</p>
                ) : (
                    notes.map((note) => (
                        <article key={note.id} className="note-card">
                            <h3>{note.title}</h3>
                            <p>{note.content}</p>

                            <div className="note-actions">
                                <button type="button" onClick={() => startEditing(note)}>
                                    Edit
                                </button>

                                <button type="button" onClick={() => deleteNote(note.id)}>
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

export default NotesPage;