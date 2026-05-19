"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Commande {
  id: number;
  date: string;
  statut: string;
  total: number;
  estTelephonique: boolean;
  client: {
    id: number;
    nom: string;
    telephone: string;
    adress: string;
  };
  livreur: {
    id: number;
    nom: string;
  } | null;
}

interface Livreur {
  id: number;
  nom: string;
}

export default function AdminCommandesPage() {
  const router = useRouter();
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [livreurs, setLivreurs] = useState<Livreur[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statutFilter, setStatutFilter] = useState("");
  const [assigningId, setAssigningId] = useState<number | null>(null);

  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
      return;
    }
    fetchCommandes();
    fetchLivreurs();
  }, [router]);

  const fetchCommandes = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/commandes");
      if (!response.ok) throw new Error("Erreur lors du chargement");
      const data = await response.json();
      setCommandes(data);
    } catch (err) {
      setError("Impossible de charger les commandes");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchLivreurs = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/livreurs");
      if (response.ok) {
        const data = await response.json();
        setLivreurs(data);
      }
    } catch (err) {
      console.error("Erreur chargement livreurs", err);
    }
  };

  const assignerLivreur = async (commandeId: number, livreurId: number) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/admin/commandes/${commandeId}/livreur/${livreurId}`,
        {
          method: "PUT",
        }
      );
      if (response.ok) {
        alert("Livreur assigné avec succès !");
        fetchCommandes(); // Recharger la liste
      } else {
        alert("Erreur lors de l'assignation");
      }
    } catch (err) {
      alert("Erreur de connexion au serveur");
    } finally {
      setAssigningId(null);
    }
  };

  // Filtrer les commandes
  const filteredCommandes = commandes.filter((c) => {
    const matchSearch =
      c.client.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.client.telephone.includes(searchTerm) ||
      `#${c.id}`.includes(searchTerm);
    const matchStatut = statutFilter === "" || c.statut === statutFilter;
    return matchSearch && matchStatut;
  });

  // Statistiques
  const stats = {
    total: commandes.length,
    enAttente: commandes.filter((c) => c.statut === "En attente").length,
    enCours: commandes.filter((c) => c.statut === "En cours").length,
    livrees: commandes.filter((c) => c.statut === "Livrée").length,
    telephoniques: commandes.filter((c) => c.estTelephonique).length,
  };

  const statuts = ["", "En attente", "En cours", "Livrée"];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement des commandes...</p>
      </div>
    );
  }

  return (
    <div className="commandes-container">
      {/* Header */}
      <div className="commandes-header">
        <div>
          <h1>📦 Gestion des commandes</h1>
          <p className="commandes-subtitle">
            Consultez et assignez les commandes aux livreurs
          </p>
        </div>
        <Link href="/admin/commande-telephonique" className="btn-primary">
          📞 Nouvelle commande téléphonique
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="commandes-stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>Total commandes</h3>
            <div className="stat-value">{stats.total}</div>
          </div>
        </div>
        <div className="stat-card warning">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>En attente</h3>
            <div className="stat-value">{stats.enAttente}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚚</div>
          <div className="stat-info">
            <h3>En cours</h3>
            <div className="stat-value">{stats.enCours}</div>
          </div>
        </div>
        <div className="stat-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>Livrées</h3>
            <div className="stat-value">{stats.livrees}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📞</div>
          <div className="stat-info">
            <h3>Téléphoniques</h3>
            <div className="stat-value">{stats.telephoniques}</div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="commandes-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Rechercher par client, téléphone ou ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-box">
          <select value={statutFilter} onChange={(e) => setStatutFilter(e.target.value)}>
            <option value="">Tous les statuts</option>
            <option value="En attente">En attente</option>
            <option value="En cours">En cours</option>
            <option value="Livrée">Livrée</option>
          </select>
        </div>
      </div>

      {/* Liste des commandes */}
      {error && <div className="error-message">{error}</div>}

      {filteredCommandes.length === 0 ? (
        <div className="empty-state">
          <p>Aucune commande trouvée</p>
        </div>
      ) : (
        <div className="commandes-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Client</th>
                <th>Téléphone</th>
                <th>Total</th>
                <th>Statut</th>
                <th>Type</th>
                <th>Livreur</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCommandes.map((c) => (
                <tr key={c.id}>
                  <td>#{c.id}</td>
                  <td>{new Date(c.date).toLocaleDateString("fr-FR")}</td>
                  <td>
                    <Link href={`/admin/commandes/${c.id}`} className="client-link">
                      {c.client.nom}
                    </Link>
                  </td>
                  <td>{c.client.telephone}</td>
                  <td>{c.total.toLocaleString()} DH</td>
                  <td>
                    <span className={`statut-badge statut-${c.statut.toLowerCase().replace(" ", "-")}`}>
                      {c.statut}
                    </span>
                  </td>
                  <td>
                    {c.estTelephonique ? (
                      <span className="type-badge telephonique">📞 Téléphonique</span>
                    ) : (
                      <span className="type-badge en-ligne">💻 En ligne</span>
                    )}
                  </td>
                  <td>
                    {c.livreur ? (
                      <span className="livreur-assigne">🛵 {c.livreur.nom}</span>
                    ) : (
                      <span className="livreur-non-assigne">Non assigné</span>
                    )}
                   </td>
                  <td className="actions-cell">
                    <Link
                      href={`/admin/commandes/${c.id}`}
                      className="btn-view"
                    >
                      👁️ Voir
                    </Link>
                    {assigningId === c.id ? (
                      <select
                        onChange={(e) => assignerLivreur(c.id, parseInt(e.target.value))}
                        defaultValue=""
                        className="assign-select"
                      >
                        <option value="">Choisir un livreur</option>
                        {livreurs.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.nom}
                          </option>
                        ))}
                        <option value="">Annuler</option>
                      </select>
                    ) : (
                      <button
                        onClick={() => setAssigningId(c.id)}
                        className="btn-assign"
                        disabled={c.statut === "Livrée"}
                      >
                        🛵 Assigner
                      </button>
                    )}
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