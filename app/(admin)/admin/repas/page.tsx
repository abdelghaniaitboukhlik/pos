"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Repas {
  id: number;
  nom: string;
  description: string;
  prix: number;
  categorie: string;
  image: string;
}

export default function AdminRepasPage() {
  const router = useRouter();
  const [repas, setRepas] = useState<Repas[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [categorieFilter, setCategorieFilter] = useState("");

  useEffect(() => {
    // Vérifier si admin est connecté
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
      return;
    }
    fetchRepas();
  }, [router]);

  const fetchRepas = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/repas");
      if (!response.ok) throw new Error("Erreur lors du chargement");
      const data = await response.json();
      setRepas(data);
    } catch (err) {
      setError("Impossible de charger les repas");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce repas ?")) return;

    try {
      const response = await fetch(`http://localhost:8080/api/admin/repas/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setRepas(repas.filter((r) => r.id !== id));
        alert("Repas supprimé avec succès !");
      } else {
        alert("Erreur lors de la suppression");
      }
    } catch (err) {
      alert("Erreur de connexion au serveur");
    }
  };

  // Filtrer les repas
  const filteredRepas = repas.filter((r) => {
    const matchSearch = r.nom.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategorie = categorieFilter === "" || r.categorie === categorieFilter;
    return matchSearch && matchCategorie;
  });

  // Catégories uniques
  const categories = ["", ...new Set(repas.map((r) => r.categorie))];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement des repas...</p>
      </div>
    );
  }

  return (
    <div className="repas-container">
      {/* Header */}
      <div className="repas-header">
        <div>
          <h1>🍕 Gestion des repas</h1>
          <p className="repas-subtitle">Ajoutez, modifiez ou supprimez les repas du menu</p>
        </div>
        <Link href="/admin/repas/ajouter" className="btn-primary">
          ➕ Ajouter un repas
        </Link>
      </div>

      {/* Filtres */}
      <div className="repas-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Rechercher un repas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-box">
          <select value={categorieFilter} onChange={(e) => setCategorieFilter(e.target.value)}>
            <option value="">Toutes les catégories</option>
            {categories.slice(1).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="repas-stats">
        <span>📊 Total : {filteredRepas.length} repas</span>
        <button className="refresh-btn" onClick={fetchRepas}>
          🔄 Actualiser
        </button>
      </div>

      {/* Liste des repas */}
      {error && <div className="error-message">{error}</div>}

      {filteredRepas.length === 0 && !loading ? (
        <div className="empty-state">
          <p>Aucun repas trouvé</p>
          <Link href="/admin/repas/ajouter" className="btn-primary">
            Ajouter votre premier repas
          </Link>
        </div>
      ) : (
        <div className="repas-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Nom</th>
                <th>Catégorie</th>
                <th>Prix</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRepas.map((r) => (
                <tr key={r.id}>
                  <td>
                    {r.image ? (
                      <img src={r.image} alt={r.nom} className="repas-image" />
                    ) : (
                      <div className="repas-image-placeholder">🍽️</div>
                    )}
                  </td>
                  <td>
                    <strong>{r.nom}</strong>
                  </td>
                  <td>
                    <span className="categorie-badge">{r.categorie}</span>
                  </td>
                  <td>{r.prix.toLocaleString()} DH</td>
                  <td className="description-cell">{r.description?.substring(0, 50)}...</td>
                  <td className="actions-cell">
                    <Link
                      href={`/admin/repas/modifier/${r.id}`}
                      className="btn-edit"
                    >
                      ✏️ Modifier
                    </Link>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="btn-danger"
                    >
                      🗑️ Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}