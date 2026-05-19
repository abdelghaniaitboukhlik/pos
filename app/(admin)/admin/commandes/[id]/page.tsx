"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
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
    email: string;
    telephone: string;
    adress: string;
  };
  livreur: {
    id: number;
    nom: string;
    telephone: string;
  } | null;
}

export default function DetailCommandePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [commande, setCommande] = useState<Commande | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
      return;
    }
    fetchCommande();
  }, [router, id]);

  const fetchCommande = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/admin/commandes/${id}`);
      if (!response.ok) throw new Error("Commande non trouvée");
      const data = await response.json();
      setCommande(data);
    } catch (err) {
      setError("Impossible de charger la commande");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement de la commande...</p>
      </div>
    );
  }

  if (error || !commande) {
    return (
      <div className="form-container">
        <div className="error-message">{error || "Commande non trouvée"}</div>
        <Link href="/admin/commandes" className="btn-secondary">
          ← Retour aux commandes
        </Link>
      </div>
    );
  }

  return (
    <div className="detail-commande-container">
      <div className="detail-header">
        <Link href="/admin/commandes" className="btn-back">
          ← Retour aux commandes
        </Link>
        <h1>📦 Commande #{commande.id}</h1>
      </div>

      <div className="detail-section">
        <h2>Informations générales</h2>
        <div className="info-grid">
          <div className="info-item">
            <label>Date :</label>
            <span>{new Date(commande.date).toLocaleString("fr-FR")}</span>
          </div>
          <div className="info-item">
            <label>Statut :</label>
            <span className={`statut-badge statut-${commande.statut.toLowerCase().replace(" ", "-")}`}>
              {commande.statut}
            </span>
          </div>
          <div className="info-item">
            <label>Type :</label>
            <span>{commande.estTelephonique ? "📞 Téléphonique" : "💻 En ligne"}</span>
          </div>
          <div className="info-item">
            <label>Total :</label>
            <span className="total-value">{commande.total.toLocaleString()} DH</span>
          </div>
        </div>
      </div>

      <div className="detail-section">
        <h2>👤 Client</h2>
        <div className="info-grid">
          <div className="info-item">
            <label>Nom :</label>
            <span>{commande.client.nom}</span>
          </div>
          <div className="info-item">
            <label>Email :</label>
            <span>{commande.client.email}</span>
          </div>
          <div className="info-item">
            <label>Téléphone :</label>
            <span>{commande.client.telephone}</span>
          </div>
          <div className="info-item">
            <label>Adresse :</label>
            <span>{commande.client.adress}</span>
          </div>
        </div>
      </div>

      <div className="detail-section">
        <h2>🛵 Livreur</h2>
        {commande.livreur ? (
          <div className="info-grid">
            <div className="info-item">
              <label>Nom :</label>
              <span>{commande.livreur.nom}</span>
            </div>
            <div className="info-item">
              <label>Téléphone :</label>
              <span>{commande.livreur.telephone}</span>
            </div>
          </div>
        ) : (
          <p className="no-livreur">Aucun livreur assigné</p>
        )}
      </div>

      <div className="detail-actions">
        <Link href="/admin/commandes" className="btn-secondary">
          Fermer
        </Link>
      </div>
    </div>
  );
}