import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotesPage from "./pages/NotesPage";

function App() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "dark";
    });

    const isLoggedIn = Boolean(localStorage.getItem("token"));

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    function toggleTheme() {
        setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Navigate to={isLoggedIn ? "/notes" : "/login"} />}
                />

                <Route
                    path="/login"
                    element={<LoginPage theme={theme} toggleTheme={toggleTheme} />}
                />

                <Route
                    path="/register"
                    element={<RegisterPage theme={theme} toggleTheme={toggleTheme} />}
                />

                <Route
                    path="/notes"
                    element={<NotesPage theme={theme} toggleTheme={toggleTheme} />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;