import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

function LoginPage({ theme, toggleTheme }) {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        try {
            const response = await api.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", response.data.token);
            navigate("/notes");
        } catch {
            setError("Invalid email or password.");
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <div className="top-bar">
                    <span className="logo">Notes</span>

                    <button
                        type="button"
                        className="theme-button auth-theme-button"
                        onClick={toggleTheme}
                    >
            <span className="theme-icon">
              {theme === "dark" ? "☀️" : "🌙"}
            </span>
                        <span>{theme === "dark" ? "Light" : "Dark"}</span>
                    </button>
                </div>

                <h1>Welcome back</h1>
                <p className="subtitle">Log in to manage your notes.</p>

                <form onSubmit={handleSubmit} className="form auth-form">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />

                    <button type="submit">Login</button>
                </form>

                {error && <p className="error">{error}</p>}

                <p className="auth-switch">
                    No account? <Link to="/register">Register</Link>
                </p>
            </section>
        </main>
    );
}

export default LoginPage;