"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Livreur {
  id: number;
  nom: string;
  login: string;
  telephone: string;
  password: string;
}

export default function AdminLivreursPage() {
  const router = useRouter();
  const [livreurs, setLivreurs] = useState<Livreur[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Vérifier si admin est connecté
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
      return;
    }
    fetchLivreurs();
  }, [router]);

  const fetchLivreurs = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/livreurs");
      if (!response.ok) throw new Error("Erreur lors du chargement");
      const data = await response.json();
      setLivreurs(data);
    } catch (err) {
      setError("Impossible de charger les livreurs");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number, nom: string) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer le livreur "${nom}" ?`)) return;

    try {
      const response = await fetch(`http://localhost:8080/api/admin/livreurs/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setLivreurs(livreurs.filter((l) => l.id !== id));
        alert("Livreur supprimé avec succès !");
      } else {
        alert("Erreur lors de la suppression");
      }
    } catch (err) {
      alert("Erreur de connexion au serveur");
    }
  };

  // Filtrer les livreurs
  const filteredLivreurs = livreurs.filter((l) =>
    l.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.login.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.telephone.includes(searchTerm)
  );

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement des livreurs...</p>
      </div>
    );
  }

  return (
    <div className="livreurs-container">
      {/* Header */}
      <div className="livreurs-header">
        <div>
          <h1>🛵 Gestion des livreurs</h1>
          <p className="livreurs-subtitle">Ajoutez, modifiez ou supprimez les livreurs</p>
        </div>
        <Link href="/admin/livreurs/ajouter" className="btn-primary">
          ➕ Ajouter un livreur
        </Link>
      </div>

      {/* Filtres */}
      <div className="livreurs-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Rechercher par nom, login ou téléphone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="livreurs-stats">
        <span>📊 Total : {filteredLivreurs.length} livreur(s)</span>
        <button className="refresh-btn" onClick={fetchLivreurs}>
          🔄 Actualiser
        </button>
      </div>

      {/* Liste des livreurs */}
      {error && <div className="error-message">{error}</div>}

      {filteredLivreurs.length === 0 && !loading ? (
        <div className="empty-state">
          <p>Aucun livreur trouvé</p>
          <Link href="/admin/livreurs/ajouter" className="btn-primary">
            Ajouter votre premier livreur
          </Link>
        </div>
      ) : (
        <div className="livreurs-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Login</th>
                <th>Téléphone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLivreurs.map((l) => (
                <tr key={l.id}>
                  <td>#{l.id}</td>
                  <td>
                    <strong>{l.nom}</strong>
                  </td>
                  <td>{l.login}</td>
                  <td>{l.telephone}</td>
                  <td className="actions-cell">
                    <Link
                      href={`/admin/livreurs/modifier/${l.id}`}
                      className="btn-edit"
                    >
                      ✏️ Modifier
                    </Link>
                    <button
                      onClick={() => handleDelete(l.id, l.nom)}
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