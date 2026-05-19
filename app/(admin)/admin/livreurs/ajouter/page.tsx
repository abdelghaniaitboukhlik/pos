"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AjouterLivreurPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    login: "",
    telephone: "",
    password: "",
  });

  useEffect(() => {
    // Vérifier si admin est connecté
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (!formData.nom || !formData.login || !formData.telephone || !formData.password) {
      setError("Veuillez remplir tous les champs");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/admin/livreurs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/admin/livreurs");
        }, 1500);
      } else {
        const errorMsg = await response.text();
        setError(errorMsg || "Erreur lors de l'ajout du livreur");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <Link href="/admin/livreurs" className="btn-back">
          ← Retour à la liste
        </Link>
        <h1>➕ Ajouter un livreur</h1>
        <p>Ajoutez un nouveau livreur pour les livraisons</p>
      </div>

      {success && (
        <div className="success-message">
          ✅ Livreur ajouté avec succès ! Redirection...
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="admin-form-group">
          <label htmlFor="nom">Nom complet *</label>
          <input
            type="text"
            id="nom"
            name="nom"
            placeholder="Ex: Jean Dupont"
            value={formData.nom}
            onChange={handleChange}
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="login">Login *</label>
          <input
            type="text"
            id="login"
            name="login"
            placeholder="Ex: jean.dupont"
            value={formData.login}
            onChange={handleChange}
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="telephone">Téléphone *</label>
          <input
            type="tel"
            id="telephone"
            name="telephone"
            placeholder="Ex: 0612345678"
            value={formData.telephone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="password">Mot de passe *</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Mot de passe"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Ajout en cours..." : "➕ Ajouter le livreur"}
          </button>
          <Link href="/admin/livreurs" className="btn-secondary">
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}