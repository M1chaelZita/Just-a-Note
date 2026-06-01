import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { texts } from "../data/texts";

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

    const isDarkTheme = theme === "dark";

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
            setError(texts.notes.loadError);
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
            setError(texts.notes.saveError);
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
            setError(texts.notes.deleteError);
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
          <span className="theme-icon">
            {isDarkTheme ? texts.theme.lightIcon : texts.theme.darkIcon}
          </span>
                    <span>
            {isDarkTheme ? texts.theme.lightMode : texts.theme.darkMode}
          </span>
                </button>

                <button type="button" className="danger-button" onClick={logout}>
                    {texts.actions.logout}
                </button>
            </div>

            <div className="notes-layout">
                <aside className="sidebar">
                    <div>
                        <div className="sidebar-logo">{texts.notes.sidebarTitle}</div>

                        <div className="sidebar-search-area">
                            <input
                                className="sidebar-search"
                                type="text"
                                placeholder={texts.notes.searchPlaceholder}
                                value={searchQuery}
                                onChange={(event) => setSearchQuery(event.target.value)}
                            />

                            {searchQuery.trim() && (
                                <div className="search-results">
                                    {searchResults.length === 0 ? (
                                        <p className="search-empty">{texts.notes.searchEmpty}</p>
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

                    <p className="sidebar-helper">{texts.notes.sidebarHelper}</p>
                </aside>

                <section className="main-area">
                    <div className="top-cards">
                        <header className="dashboard-header">
                            <div>
                                <p className="eyebrow">{texts.notes.headerEyebrow}</p>
                                <h1>{texts.notes.headerTitle}</h1>
                                <p className="subtitle">{texts.notes.headerSubtitle}</p>
                            </div>

                            <div className="overview-grid">
                                <div className="overview-card">
                                    <span className="overview-number">{notes.length}</span>
                                    <span className="overview-label">
                    {notes.length === 1
                        ? texts.notes.noteSaved
                        : texts.notes.notesSaved}
                  </span>
                                </div>

                                <div className="overview-card">
                                    <span className="overview-icon">⌕</span>
                                    <span className="overview-label">
                    {texts.notes.searchHint}
                  </span>
                                </div>
                            </div>
                        </header>

                        <section id="editor" className="editor-card">
                            <div className="section-heading">
                                <div>
                                    <p className="eyebrow">
                                        {editingNoteId
                                            ? texts.notes.editingEyebrow
                                            : texts.notes.createEyebrow}
                                    </p>
                                    <h2>
                                        {editingNoteId
                                            ? texts.notes.editTitle
                                            : texts.notes.createTitle}
                                    </h2>
                                </div>

                                {editingNoteId && (
                                    <button
                                        type="button"
                                        className="ghost-button"
                                        onClick={cancelEditing}
                                    >
                                        {texts.actions.cancel}
                                    </button>
                                )}
                            </div>

                            <form onSubmit={handleSubmit} className="form editor-form">
                                <input
                                    type="text"
                                    placeholder={texts.notes.noteTitlePlaceholder}
                                    value={title}
                                    onChange={(event) => setTitle(event.target.value)}
                                    required
                                />

                                <textarea
                                    placeholder={texts.notes.noteContentPlaceholder}
                                    value={content}
                                    onChange={(event) => setContent(event.target.value)}
                                    required
                                />

                                <button type="submit">
                                    {editingNoteId
                                        ? texts.notes.saveButton
                                        : texts.notes.createButton}
                                </button>
                            </form>
                        </section>
                    </div>

                    {error && <p className="error">{error}</p>}

                    <section id="notes" className="notes-section">
                        <div className="section-heading">
                            <div>
                                <p className="eyebrow">{texts.notes.collectionEyebrow}</p>
                                <h2>{texts.notes.collectionTitle}</h2>
                            </div>
                        </div>

                        <div className="notes-grid">
                            {notes.length === 0 ? (
                                <div className="note-card empty-card">
                                    <h3>{texts.notes.emptyTitle}</h3>
                                    <p>{texts.notes.emptyText}</p>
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
                                                {texts.actions.edit}
                                            </button>

                                            <button
                                                type="button"
                                                className="danger-button"
                                                onClick={() => askDelete(note)}
                                            >
                                                {texts.actions.delete}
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
                        <p className="eyebrow">{texts.notes.confirmDeleteEyebrow}</p>
                        <h2>{texts.notes.confirmDeleteTitle(noteToDelete.title)}</h2>

                        <div className="modal-actions">
                            <button
                                type="button"
                                className="cancel-button"
                                onClick={() => setNoteToDelete(null)}
                            >
                                {texts.actions.cancel}
                            </button>

                            <button
                                type="button"
                                className="danger-button"
                                onClick={confirmDelete}
                            >
                                {texts.notes.deleteNoteButton}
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
                            aria-label={texts.notes.closeDetailLabel}
                        >
                            ×
                        </button>

                        <div className="modal-header">
                            <div>
                                <p className="eyebrow">{texts.notes.detailEyebrow}</p>
                                <h2>{selectedNote.title}</h2>
                            </div>
                        </div>

                        <div className="note-detail-body">
                            <p className="note-detail-content">{selectedNote.content}</p>
                        </div>

                        <div className="modal-actions">
                            <button type="button" onClick={() => startEditing(selectedNote)}>
                                {texts.notes.editNoteButton}
                            </button>

                            <button
                                type="button"
                                className="danger-button"
                                onClick={() => {
                                    setSelectedNote(null);
                                    askDelete(selectedNote);
                                }}
                            >
                                {texts.actions.delete}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

export default NotesPage;