import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import { texts } from "../data/texts";

function RegisterPage({ theme, toggleTheme }) {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const isDarkTheme = theme === "dark";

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
            setError(texts.auth.registerError);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <div className="top-bar">
                    <span className="logo">{texts.app.name}</span>

                    <button
                        type="button"
                        className="theme-button auth-theme-button"
                        onClick={toggleTheme}
                    >
            <span className="theme-icon">
              {isDarkTheme ? texts.theme.lightIcon : texts.theme.darkIcon}
            </span>
                        <span>{isDarkTheme ? texts.theme.light : texts.theme.dark}</span>
                    </button>
                </div>

                <h1>{texts.auth.registerTitle}</h1>
                <p className="subtitle">{texts.auth.registerSubtitle}</p>

                <form onSubmit={handleSubmit} className="form auth-form">
                    <input
                        type="email"
                        placeholder={texts.auth.emailPlaceholder}
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder={texts.auth.passwordPlaceholder}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />

                    <button type="submit">{texts.auth.registerButton}</button>
                </form>

                {error && <p className="error">{error}</p>}

                <p className="auth-switch">
                    {texts.auth.alreadyHaveAccount}{" "}
                    <Link to="/login">{texts.auth.loginLink}</Link>
                </p>
            </section>
        </main>
    );
}

export default RegisterPage;