"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function DetailCommandeClientPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [commande, setCommande] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const client = localStorage.getItem("client");
    if (!client) {
      router.push("/login");
      return;
    }
    fetchCommande();
  }, [router, id]);

  const fetchCommande = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/commandes/${id}`);
      const data = await response.json();
      setCommande(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Chargement...</div>;
  if (!commande) return <div>Commande non trouvée</div>;

  return (
    <div className="detail-commande-container">
      <Link href="/commandes" className="btn-back">← Retour</Link>
      <h1>Commande #{commande.id}</h1>
      
      <div className="detail-section">
        <h2>Informations</h2>
        <p><strong>Date :</strong> {new Date(commande.date).toLocaleString("fr-FR")}</p>
        <p><strong>Statut :</strong> {commande.statut}</p>
        <p><strong>Total :</strong> {commande.total.toLocaleString()} DH</p>
      </div>

      <div className="detail-section">
        <h2>Client</h2>
        <p><strong>Nom :</strong> {commande.client?.nom}</p>
        <p><strong>Adresse :</strong> {commande.client?.adress}</p>
      </div>

      <div className="detail-section">
        <h2>Livreur</h2>
        <p>{commande.livreur?.nom || "Aucun livreur assigné"}</p>
      </div>
    </div>
  );
}