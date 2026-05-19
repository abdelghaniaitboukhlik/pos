"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AjouterRepasPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    prix: "",
    categorie: "",
    image: "",
  });

  useEffect(() => {
    // Vérifier si admin est connecté
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
    if (!formData.nom || !formData.prix || !formData.categorie) {
      setError("Veuillez remplir tous les champs obligatoires");
      setLoading(false);
      return;
    }

    const repasData = {
      nom: formData.nom,
      description: formData.description,
      prix: parseFloat(formData.prix),
      categorie: formData.categorie,
      image: formData.image || "",
    };

    try {
      const response = await fetch("http://localhost:8080/api/admin/repas", {
        method: "POST",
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
        setError(errorMsg || "Erreur lors de l'ajout du repas");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "Entrée",
    "Plat principal",
    "Dessert",
    "Boisson",
  ];

  return (
    <div className="form-container">
      {/* Header */}
      <div className="form-header">
        <Link href="/admin/repas" className="btn-back">
          ← Retour à la liste
        </Link>
        <h1>➕ Ajouter un repas</h1>
        <p>Ajoutez un nouveau plat au menu du restaurant</p>
      </div>

      {/* Message de succès */}
      {success && (
        <div className="success-message">
          ✅ Repas ajouté avec succès ! Redirection...
        </div>
      )}

      {/* Message d'erreur */}
      {error && <div className="error-message">{error}</div>}

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="admin-form">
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
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Ajout en cours..." : "➕ Ajouter le repas"}
          </button>
          <Link href="/admin/repas" className="btn-secondary">
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}