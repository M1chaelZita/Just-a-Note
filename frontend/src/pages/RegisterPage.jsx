import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

function RegisterPage({ theme, toggleTheme }) {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        try {
            const response = await api.post("/auth/register", {
                email,
                password,
            });

            localStorage.setItem("token", response.data.token);
            navigate("/notes");
        } catch {
            setError("Registration failed.");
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

                <h1>Create account</h1>
                <p className="subtitle">Start saving your notes securely.</p>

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

                    <button type="submit">Register</button>
                </form>

                {error && <p className="error">{error}</p>}

                <p className="auth-switch">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </section>
        </main>
    );
}

export default RegisterPage;