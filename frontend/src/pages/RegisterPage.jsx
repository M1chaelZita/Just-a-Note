import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

function RegisterPage() {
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
        } catch (error) {
            setError("Registration failed.");
        }
    }

    return (
        <main className="page">
            <h1>Register</h1>

            <form onSubmit={handleSubmit} className="form">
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

            <p>
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </main>
    );
}

export default RegisterPage;