"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import './mescommandes.css';
interface Commande {
  id: number;
  date: string;
  statut: string;
  total: number;
  estTelephonique: boolean;
}

export default function MesCommandesPage() {
  const router = useRouter();
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [loading, setLoading] = useState(true);
  const [client, setClient] = useState<any>(null);

  useEffect(() => {
    const savedClient = localStorage.getItem("client");
    if (!savedClient) {
      router.push("/login");
      return;
    }
    const clientData = JSON.parse(savedClient);
    setClient(clientData);
    fetchCommandes(clientData.id);
  }, [router]);

  const fetchCommandes = async (clientId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/commandes/client/${clientId}`);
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

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="mes-commandes-container">
      <h1>📦 Mes commandes</h1>
      {commandes.length === 0 ? (
        <div className="empty-state">
          <p>Aucune commande</p>
          <Link href="/menu" className="btn-primary">Voir le menu</Link>
        </div>
      ) : (
        <div className="commandes-list">
          {commandes.map((cmd) => (
            <div key={cmd.id} className="commande-card">
              <div className="commande-header">
                <span>Commande #{cmd.id}</span>
                <span className={`commande-statut ${getStatutClass(cmd.statut)}`}>{cmd.statut}</span>
              </div>
              <div className="commande-info">
                <span>📅 {new Date(cmd.date).toLocaleDateString("fr-FR")}</span>
                <span>💰 {cmd.total.toLocaleString()} DH</span>
              </div>
              <Link href={`/commandes/${cmd.id}`} className="btn-view">Voir le détail</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}