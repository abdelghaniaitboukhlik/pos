"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import "./login.css";

export default function AdminLoginPage() {
  const router = useRouter();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Utilisation de la méthode GET (qui fonctionne)
      const response = await fetch(
        `http://localhost:8080/api/admin/login/${login}?password=${password}`
      );

      if (response.ok) {
        const admin = await response.json();
        localStorage.setItem("admin", JSON.stringify(admin));
        router.push("/admin/dashboard");
      } else {
        const errorMsg = await response.text();
        setError(errorMsg || "Login ou mot de passe incorrect");
      }
    } catch (err) {
      console.error("Erreur:", err);
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h1>🔐 Administration</h1>
        <p>Connectez-vous à votre espace personnel</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Login"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
            autoFocus
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

        <Link href="/" className="back-home">
          ← Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}