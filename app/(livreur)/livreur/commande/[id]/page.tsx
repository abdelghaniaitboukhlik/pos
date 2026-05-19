"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import './detaillivraison.css'
interface Commande {
  id: number;
  date: string;
  statut: string;
  total: number;
  client: {
    nom: string;
    telephone: string;
    adress: string;
  };
  livreur: {
    id: number;
    nom: string;
  } | null;
}

export default function DetailLivraisonPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [commande, setCommande] = useState<Commande | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const livreur = localStorage.getItem("livreur");
    if (!livreur) {
      router.push("/livreur/login");
      return;
    }
    fetchCommande();
  }, [router, id]);

  const fetchCommande = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/admin/commandes/${id}`);
      const data = await response.json();
      setCommande(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatut = async (nouveauStatut: string) => {
    setUpdating(true);
    try {
      const response = await fetch(
        `http://localhost:8080/api/livreurs/commandes/${id}/statut?statut=${nouveauStatut}`,
        { method: "PUT" }
      );

      if (response.ok) {
        alert(`Statut mis à jour : ${nouveauStatut}`);
        fetchCommande();
      } else {
        alert("Erreur lors de la mise à jour");
      }
    } catch (err) {
      alert("Erreur de connexion");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  if (!commande) {
    return <div>Commande non trouvée</div>;
  }

  return (
    <div className="detail-commande-container">
      <Link href="/livreur/mes-livraisons" className="btn-back">
        ← Retour
      </Link>

      <h1>📦 Commande #{commande.id}</h1>

      <div className="detail-section">
        <h2>Informations</h2>
        <p><strong>Statut actuel :</strong> {commande.statut}</p>
        <p><strong>Total :</strong> {commande.total.toLocaleString()} DH</p>
      </div>

      <div className="detail-section">
        <h2>👤 Client</h2>
        <p><strong>Nom :</strong> {commande.client.nom}</p>
        <p><strong>Téléphone :</strong> {commande.client.telephone}</p>
        <p><strong>Adresse :</strong> {commande.client.adress}</p>
      </div>

      <div className="detail-section">
        <h2>🛵 Mettre à jour le statut</h2>
        <div className="statut-buttons">
          {commande.statut === "En attente" && (
            <button
              onClick={() => updateStatut("En cours")}
              disabled={updating}
              className="btn-cours"
            >
              🚚 Prendre en charge
            </button>
          )}
          {commande.statut === "En cours" && (
            <button
              onClick={() => updateStatut("Livrée")}
              disabled={updating}
              className="btn-livree"
            >
              ✅ Marquer comme livrée
            </button>
          )}
          {commande.statut === "Livrée" && (
            <p className="livree-message">✅ Commande déjà livrée</p>
          )}
        </div>
      </div>
    </div>
  );
}