import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function NotesPage({ theme, toggleTheme }) {
    const navigate = useNavigate();

    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [editingNoteId, setEditingNoteId] = useState(null);
    const [selectedNote, setSelectedNote] = useState(null);
    const [noteToDelete, setNoteToDelete] = useState(null);
    const [highlightedNoteId, setHighlightedNoteId] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        loadNotes();
    }, []);

    const searchResults = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) {
            return [];
        }

        return notes.filter((note) => {
            return (
                note.title.toLowerCase().includes(query) ||
                note.content.toLowerCase().includes(query)
            );
        });
    }, [notes, searchQuery]);

    async function loadNotes() {
        try {
            const response = await api.get("/notes");
            setNotes(response.data);
        } catch {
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
        } catch {
            setError("Failed to save note.");
        }
    }

    function startEditing(note) {
        setSelectedNote(null);
        setEditingNoteId(note.id);
        setTitle(note.title);
        setContent(note.content);

        document.getElementById("editor")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }

    function cancelEditing() {
        setEditingNoteId(null);
        setTitle("");
        setContent("");
    }

    function askDelete(note) {
        setNoteToDelete(note);
    }

    async function confirmDelete() {
        if (!noteToDelete) {
            return;
        }

        try {
            await api.delete(`/notes/${noteToDelete.id}`);
            setNoteToDelete(null);
            setSelectedNote(null);
            await loadNotes();
        } catch {
            setError("Failed to delete note.");
        }
    }

    function scrollToNote(id) {
        setHighlightedNoteId(id);
        setSearchQuery("");

        document.getElementById(`note-${id}`)?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });

        setTimeout(() => {
            setHighlightedNoteId(null);
        }, 1400);
    }

    function logout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return (
        <main className="notes-page">
            <div className="floating-actions">
                <button type="button" className="theme-button" onClick={toggleTheme}>
                    <span className="theme-icon">{theme === "dark" ? "☀️" : "🌙"}</span>
                    <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
                </button>

                <button type="button" className="danger-button" onClick={logout}>
                    Logout
                </button>
            </div>

            <div className="notes-layout">
                <aside className="sidebar">
                    <div>
                        <div className="sidebar-logo">Note search</div>

                        <div className="sidebar-search-area">
                            <input
                                className="sidebar-search"
                                type="text"
                                placeholder="Search notes..."
                                value={searchQuery}
                                onChange={(event) => setSearchQuery(event.target.value)}
                            />

                            {searchQuery.trim() && (
                                <div className="search-results">
                                    {searchResults.length === 0 ? (
                                        <p className="search-empty">No notes found</p>
                                    ) : (
                                        searchResults.slice(0, 6).map((note) => (
                                            <button
                                                key={note.id}
                                                type="button"
                                                className="search-result"
                                                onClick={() => scrollToNote(note.id)}
                                            >
                                                <span>{note.title}</span>
                                            </button>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <p className="sidebar-helper">
                        Click a search result to jump directly to the note.
                    </p>
                </aside>

                <section className="main-area">
                    <div className="top-cards">
                        <header className="dashboard-header">
                            <div>
                                <p className="eyebrow">Personal workspace</p>
                                <h1>My Notes</h1>
                                <p className="subtitle">
                                    Create, edit and organize your notes in one place.
                                </p>
                            </div>

                            <div className="overview-grid">
                                <div className="overview-card">
                                    <span className="overview-number">{notes.length}</span>
                                    <span className="overview-label">
                    {notes.length === 1 ? "note saved" : "notes saved"}
                  </span>
                                </div>

                                <div className="overview-card">
                                    <span className="overview-icon">⌕</span>
                                    <span className="overview-label">
                    Use search to quickly find a note.
                  </span>
                                </div>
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

                            <form onSubmit={handleSubmit} className="form editor-form">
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
                    </div>

                    {error && <p className="error">{error}</p>}

                    <section id="notes" className="notes-section">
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
                                    <article
                                        id={`note-${note.id}`}
                                        key={note.id}
                                        className={`note-card clickable-card ${
                                            highlightedNoteId === note.id ? "highlighted-note" : ""
                                        }`}
                                        onClick={() => setSelectedNote(note)}
                                    >
                                        <div>
                                            <h3>{note.title}</h3>
                                            <p>{note.content}</p>
                                        </div>

                                        <div
                                            className="note-actions"
                                            onClick={(event) => event.stopPropagation()}
                                        >
                                            <button type="button" onClick={() => startEditing(note)}>
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className="danger-button"
                                                onClick={() => askDelete(note)}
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
            </div>

            {noteToDelete && (
                <div className="modal-backdrop" onClick={() => setNoteToDelete(null)}>
                    <div
                        className="modal-card small-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <p className="eyebrow">Confirm delete</p>
                        <h2>Are you sure you wanna delete “{noteToDelete.title}”?</h2>

                        <div className="modal-actions">
                            <button
                                type="button"
                                className="cancel-button"
                                onClick={() => setNoteToDelete(null)}
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                className="danger-button"
                                onClick={confirmDelete}
                            >
                                Delete note
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {selectedNote && (
                <div className="modal-backdrop" onClick={() => setSelectedNote(null)}>
                    <div
                        className="modal-card note-detail-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="modal-close-button"
                            onClick={() => setSelectedNote(null)}
                            aria-label="Close note detail"
                        >
                            ×
                        </button>

                        <div className="modal-header">
                            <div>
                                <p className="eyebrow">Note detail</p>
                                <h2>{selectedNote.title}</h2>
                            </div>
                        </div>

                        <div className="note-detail-body">
                            <p className="note-detail-content">{selectedNote.content}</p>
                        </div>

                        <div className="modal-actions">
                            <button type="button" onClick={() => startEditing(selectedNote)}>
                                Edit note
                            </button>

                            <button
                                type="button"
                                className="danger-button"
                                onClick={() => {
                                    setSelectedNote(null);
                                    askDelete(selectedNote);
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

export default NotesPage;