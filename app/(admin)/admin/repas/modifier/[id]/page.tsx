"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

interface Repas {
  id: number;
  nom: string;
  description: string;
  prix: number;
  categorie: string;
  image: string;
}

export default function ModifierRepasPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<Repas>({
    id: 0,
    nom: "",
    description: "",
    prix: 0,
    categorie: "",
    image: "",
  });

  useEffect(() => {
    // Vérifier si admin est connecté
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
      return;
    }
    fetchRepas();
  }, [router, id]);

  const fetchRepas = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/admin/repas/${id}`);
      if (!response.ok) throw new Error("Repas non trouvé");
      const data = await response.json();
      setFormData(data);
    } catch (err) {
      setError("Impossible de charger le repas");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    // Validation
    if (!formData.nom || !formData.prix || !formData.categorie) {
      setError("Veuillez remplir tous les champs obligatoires");
      setSaving(false);
      return;
    }

    const repasData = {
      nom: formData.nom,
      description: formData.description,
      prix: formData.prix,
      categorie: formData.categorie,
      image: formData.image || "",
    };

    try {
      const response = await fetch(`http://localhost:8080/api/admin/repas/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(repasData),
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/admin/repas");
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

  const categories = [
    "Entrée",
    "Plat principal",
    "Dessert",
    "Boisson",
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement du repas...</p>
      </div>
    );
  }

  return (
    <div className="form-container">
      {/* Header */}
      <div className="form-header">
        <Link href="/admin/repas" className="btn-back">
          ← Retour à la liste
        </Link>
        <h1>✏️ Modifier le repas</h1>
        <p>Modifiez les informations du repas</p>
      </div>

      {/* Message de succès */}
      {success && (
        <div className="success-message">
          ✅ Repas modifié avec succès ! Redirection...
        </div>
      )}

      {/* Message d'erreur */}
      {error && <div className="error-message">{error}</div>}

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="admin-form">
        {/* ID (lecture seule) */}
        <div className="admin-form-group">
          <label>ID du repas</label>
          <input type="text" value={`#${formData.id}`} disabled />
        </div>

        {/* Nom */}
        <div className="admin-form-group">
          <label htmlFor="nom">Nom du repas *</label>
          <input
            type="text"
            id="nom"
            name="nom"
            placeholder="Ex: Pizza Margherita"
            value={formData.nom}
            onChange={handleChange}
            required
          />
        </div>

        {/* Catégorie */}
        <div className="admin-form-group">
          <label htmlFor="categorie">Catégorie *</label>
          <select
            id="categorie"
            name="categorie"
            value={formData.categorie}
            onChange={handleChange}
            required
          >
            <option value="">Sélectionner une catégorie</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Prix */}
        <div className="admin-form-group">
          <label htmlFor="prix">Prix (DH) *</label>
          <input
            type="number"
            id="prix"
            name="prix"
            placeholder="Ex: 45"
            value={formData.prix}
            onChange={handleChange}
            step="0.01"
            min="0"
            required
          />
        </div>

        {/* Description */}
        <div className="admin-form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            placeholder="Décrivez le repas (ingrédients, particularités...)"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        {/* Image URL */}
        <div className="admin-form-group">
          <label htmlFor="image">Image URL</label>
          <input
            type="text"
            id="image"
            name="image"
            placeholder="https://exemple.com/image.jpg"
            value={formData.image}
            onChange={handleChange}
          />
          {formData.image && (
            <div className="image-preview">
              <p>Aperçu :</p>
              <img src={formData.image} alt="Aperçu" />
            </div>
          )}
        </div>

        {/* Boutons */}
        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? "Enregistrement..." : "💾 Enregistrer les modifications"}
          </button>
          <Link href="/admin/repas" className="btn-secondary">
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}