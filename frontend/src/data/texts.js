export const texts = {
    app: {
        name: "Just a Note",
    },

    theme: {
        light: "Light",
        dark: "Dark",
        lightMode: "Light mode",
        darkMode: "Dark mode",
        lightIcon: "☀️",
        darkIcon: "🌙",
    },

    actions: {
        logout: "Logout",
        cancel: "Cancel",
        edit: "Edit",
        delete: "Delete",
    },

    auth: {
        emailPlaceholder: "Email",
        passwordPlaceholder: "Password",

        loginTitle: "Welcome back",
        loginSubtitle: "Log in to check your notes or create new ones!",
        loginButton: "Login",
        loginError: "Invalid email or password",
        noAccount: "Don't have an account yet?",
        registerLink: "Sign up!",

        registerTitle: "Create account",
        registerSubtitle: "Sign up and start creating notes today!",
        registerButton: "Register",
        registerError: "Registration failed",
        alreadyHaveAccount: "Already have an account?",
        loginLink: "Login",
    },

    notes: {
        sidebarTitle: "Find a note",
        searchPlaceholder: "Search for notes...",
        searchEmpty: "No notes found",
        sidebarHelper: "Type a keyword to jump to a note.",

        headerEyebrow: "Personal workspace",
        headerTitle: "Just my Notes",
        headerSubtitle: "Look at what you have noted or cook up something new!",

        noteSaved: "note saved",
        notesSaved: "notes saved",
        searchHint: "Use search to quickly find a note.",

        createEyebrow: "Editor",
        editingEyebrow: "Editing",
        createTitle: "Create note",
        editTitle: "Edit note",
        noteTitlePlaceholder: "Note title",
        noteContentPlaceholder: "Write your note here...",
        createButton: "Create note",
        saveButton: "Save changes",

        collectionEyebrow: "Library",
        collectionTitle: "Your notes",
        emptyTitle: "No notes yet",
        emptyText: "Start by writing your first note in the editor above.",

        confirmDeleteEyebrow: "Confirm delete",
        confirmDeleteTitle: (title) => `Are you sure you wanna delete “${title}”?`,
        deleteNoteButton: "Delete note",

        detailEyebrow: "Note detail",
        closeDetailLabel: "Close note detail",
        editNoteButton: "Edit note",

        loadError: "Failed to load notes. Please log in again.",
        saveError: "Failed to save note.",
        deleteError: "Failed to delete note.",
    },
};