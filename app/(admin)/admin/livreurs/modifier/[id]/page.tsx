"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

interface Livreur {
  id: number;
  nom: string;
  login: string;
  telephone: string;
  password: string;
}

export default function ModifierLivreurPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<Livreur>({
    id: 0,
    nom: "",
    login: "",
    telephone: "",
    password: "",
  });

  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
      return;
    }
    fetchLivreur();
  }, [router, id]);

  const fetchLivreur = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/admin/livreurs/${id}`);
      if (!response.ok) throw new Error("Livreur non trouvé");
      const data = await response.json();
      setFormData(data);
    } catch (err) {
      setError("Impossible de charger le livreur");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    if (!formData.nom || !formData.login || !formData.telephone) {
      setError("Veuillez remplir tous les champs obligatoires");
      setSaving(false);
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/api/admin/livreurs/${id}`, {
        method: "PUT",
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
        setError(errorMsg || "Erreur lors de la modification");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement du livreur...</p>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-header">
        <Link href="/admin/livreurs" className="btn-back">
          ← Retour à la liste
        </Link>
        <h1>✏️ Modifier le livreur</h1>
        <p>Modifiez les informations du livreur</p>
      </div>

      {success && (
        <div className="success-message">
          ✅ Livreur modifié avec succès ! Redirection...
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="admin-form-group">
          <label>ID</label>
          <input type="text" value={`#${formData.id}`} disabled />
        </div>

        <div className="admin-form-group">
          <label htmlFor="nom">Nom complet *</label>
          <input
            type="text"
            id="nom"
            name="nom"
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
            value={formData.telephone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="password">Mot de passe</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Laisser vide pour ne pas changer"
            value={formData.password}
            onChange={handleChange}
          />
          <small>Laisser vide pour conserver le mot de passe actuel</small>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? "Enregistrement..." : "💾 Enregistrer les modifications"}
          </button>
          <Link href="/admin/livreurs" className="btn-secondary">
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}