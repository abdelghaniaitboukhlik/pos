"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalRepas: 0,
    totalCommandes: 0,
    totalLivreurs: 0,
    totalClients: 0,
    caJour: 0,
    caMois: 0,
    commandesEnAttente: 0,
    commandesLivrees: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [adminName, setAdminName] = useState("");

  useEffect(() => {
    // Vérifier si admin est connecté
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
      return;
    }
    const adminData = JSON.parse(admin);
    setAdminName(adminData.login || "Admin");

    fetchStats();
  }, [router]);

  const fetchStats = async () => {
    try {
      // Appels aux APIs
      const [repasRes, commandesRes, livreursRes, clientsRes] = await Promise.all([
        fetch("http://localhost:8080/api/repas"),
        fetch("http://localhost:8080/api/admin/commandes"),
        fetch("http://localhost:8080/api/livreurs"),
        fetch("http://localhost:8080/api/clients"),
      ]);

      const repas = repasRes.ok ? await repasRes.json() : [];
      const commandes = commandesRes.ok ? await commandesRes.json() : [];
      const livreurs = livreursRes.ok ? await livreursRes.json() : [];
      const clients = clientsRes.ok ? await clientsRes.json() : [];

      // Calcul des statistiques
      const today = new Date().toISOString().split("T")[0];
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();

      const caJour = commandes
        .filter((c: any) => c.date?.startsWith(today))
        .reduce((sum: number, c: any) => sum + (c.total || 0), 0);

      const caMois = commandes
        .filter((c: any) => {
          const date = new Date(c.date);
          return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
        })
        .reduce((sum: number, c: any) => sum + (c.total || 0), 0);

      const commandesEnAttente = commandes.filter((c: any) => c.statut === "En attente").length;
      const commandesLivrees = commandes.filter((c: any) => c.statut === "Livrée").length;

      setStats({
        totalRepas: repas.length || 0,
        totalCommandes: commandes.length || 0,
        totalLivreurs: livreurs.length || 0,
        totalClients: clients.length || 0,
        caJour: caJour,
        caMois: caMois,
        commandesEnAttente: commandesEnAttente,
        commandesLivrees: commandesLivrees,
      });
    } catch (err: any) {
      console.error("Erreur chargement stats:", err);
      setError(err.message || "Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement des statistiques...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <p>❌ {error}</p>
        <button onClick={() => window.location.reload()}>Réessayer</button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>📊 Tableau de bord</h1>
          <p className="dashboard-subtitle">
            Bienvenue, <strong>{adminName}</strong> ! Voici l'activité de votre restaurant
          </p>
        </div>
        <div className="dashboard-date">
          {new Date().toLocaleDateString("fr-FR", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🍕</div>
          <div className="stat-info">
            <h3>Total Repas</h3>
            <div className="stat-value">{stats.totalRepas}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>Total Commandes</h3>
            <div className="stat-value">{stats.totalCommandes}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>Total Clients</h3>
            <div className="stat-value">{stats.totalClients}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🛵</div>
          <div className="stat-info">
            <h3>Total Livreurs</h3>
            <div className="stat-value">{stats.totalLivreurs}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>CA du jour</h3>
            <div className="stat-value">{stats.caJour.toLocaleString()} DH</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <h3>CA du mois</h3>
            <div className="stat-value">{stats.caMois.toLocaleString()} DH</div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>Commandes en attente</h3>
            <div className="stat-value">{stats.commandesEnAttente}</div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>Commandes livrées</h3>
            <div className="stat-value">{stats.commandesLivrees}</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>⚡ Actions rapides</h2>
        <div className="actions-grid">
          <button className="action-btn" onClick={() => router.push("/admin/repas/ajouter")}>
            ➕ Ajouter un repas
          </button>
          <button className="action-btn" onClick={() => router.push("/admin/commande-telephonique")}>
            📞 Commande téléphonique
          </button>
          <button className="action-btn" onClick={() => router.push("/admin/livreurs/ajouter")}>
            🛵 Ajouter un livreur
          </button>
          <button className="action-btn" onClick={() => router.push("/admin/commandes")}>
            📦 Voir toutes les commandes
          </button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="recent-orders">
        <h2>📋 Dernières commandes</h2>
        <button className="refresh-btn" onClick={fetchStats}>🔄 Actualiser</button>
        <div id="recent-orders-list" className="orders-list">
          <p className="loading-text">Chargement des commandes...</p>
        </div>
      </div>
    </div>
  );
}