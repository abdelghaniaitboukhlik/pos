"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartContext";  // ← AJOUTER
import "./Login.css";
import Footer from "@/components/Footer";
import NavBarClient from "@/components/NavBarClient";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { loginClient } = useCart();  // ← AJOUTER
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/clients/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // ← MODIFIER : Utiliser loginClient du contexte
        loginClient(data);
        alert("Connexion réussie !");
        router.push("/menu");
      } else {
        setError(data.message || "Email ou mot de passe incorrect");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavBarClient />
      <div className="login-page">
        <div className="login-card">
          <h1 className="login-title">Connexion</h1>

          {error && <div className="error-message">{error}</div>}

          <form className="login-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

          <div className="signup-link">
            <p>
              Vous n'avez pas de compte ? <Link href="/register">Inscrivez-vous</Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}