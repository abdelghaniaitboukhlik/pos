"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import "./login.css";
export default function LivreurLoginPage() {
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
      const response = await fetch(
        `http://localhost:8080/api/livreurs/login/${login}?password=${password}`
      );

      if (response.ok) {
        const livreur = await response.json();
        localStorage.setItem("livreur", JSON.stringify(livreur));
        router.push("/livreur/mes-livraisons");
      } else {
        setError("Login ou mot de passe incorrect");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="livreur-login-page">
      <div className="livreur-login-card">
        <h1>🛵 Espace Livreur</h1>
        <p>Connectez-vous pour gérer vos livraisons</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Login"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <Link href="/" className="back-home">
          ← Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}