"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import './meslivraisons.css'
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
}

export default function MesLivraisonsPage() {
  const router = useRouter();
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [loading, setLoading] = useState(true);
  const [livreur, setLivreur] = useState<any>(null);

  useEffect(() => {
    const savedLivreur = localStorage.getItem("livreur");
    if (!savedLivreur) {
      router.push("/livreur/login");
      return;
    }
    const livreurData = JSON.parse(savedLivreur);
    setLivreur(livreurData);
    fetchCommandes(livreurData.id);
  }, [router]);

  const fetchCommandes = async (livreurId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/livreurs/${livreurId}/commandes`);
      const data = await response.json();
      setCommandes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatutClass = (statut: string) => {
    switch (statut) {
      case "En attente": return "statut-attente";
      case "En cours": return "statut-cours";
      case "Livrée": return "statut-livree";
      default: return "";
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement de vos livraisons...</p>
      </div>
    );
  }

  return (
    <div className="mes-livraisons-container">
      <h1>📦 Mes livraisons</h1>
      <p>Commandes assignées à {livreur?.nom}</p>

      {commandes.length === 0 ? (
        <div className="empty-state">
          <p>Aucune commande assignée pour le moment</p>
        </div>
      ) : (
        <div className="livraisons-list">
          {commandes.map((cmd) => (
            <div key={cmd.id} className="livraison-card">
              <div className="livraison-header">
                <span className="livraison-id">Commande #{cmd.id}</span>
                <span className={`livraison-statut ${getStatutClass(cmd.statut)}`}>
                  {cmd.statut}
                </span>
              </div>
              <div className="livraison-info">
                <div className="info-item">
                  <label>Client :</label>
                  <span>{cmd.client.nom}</span>
                </div>
                <div className="info-item">
                  <label>Téléphone :</label>
                  <span>{cmd.client.telephone}</span>
                </div>
                <div className="info-item">
                  <label>Adresse :</label>
                  <span>{cmd.client.adress}</span>
                </div>
                <div className="info-item">
                  <label>Total :</label>
                  <span>{cmd.total.toLocaleString()} DH</span>
                </div>
              </div>
              <div className="livraison-actions">
                <Link href={`/livreur/commande/${cmd.id}`} className="btn-view">
                  👁️ Voir le détail
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}