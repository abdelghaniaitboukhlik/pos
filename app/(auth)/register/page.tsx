"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import NavBarClient from "@/components/NavBarClient";
import Link from "next/link";
import "./Register.css";  // ← IMPORT DU CSS

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    adress: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/clients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Inscription réussie ! Connectez-vous.");
        router.push("/login");
      } else {
        setError(data.message || "Erreur lors de l'inscription");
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
      <div className="register-page">  {/* ← CHANGÉ */}
        <div className="register-card">  {/* ← CHANGÉ */}
          <h1 className="register-title">Inscription</h1>  {/* ← CHANGÉ */}
          <p className="register-subtitle">Créez votre compte client</p>  {/* ← AJOUTÉ */}

          {error && <div className="error-message">{error}</div>}

          <form className="register-form" onSubmit={handleSubmit}>  {/* ← CHANGÉ */}
            <input
              type="text"
              name="nom"
              placeholder="Nom complet"
              value={formData.nom}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="telephone"
              placeholder="Téléphone"
              value={formData.telephone}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="adress"
              placeholder="Adresse de livraison"
              value={formData.adress}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Mot de passe"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Inscription..." : "S'inscrire"}
            </button>
          </form>

          <div className="login-link">  {/* ← CHANGÉ */}
            <p>
              Déjà un compte ? <Link href="/login">Connectez-vous</Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}