import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotesPage from "./pages/NotesPage";

function App() {
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
      <BrowserRouter>
        <Routes>
          <Route
              path="/"
              element={<Navigate to={isLoggedIn ? "/notes" : "/login"} />}
          />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/notes" element={<NotesPage />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;