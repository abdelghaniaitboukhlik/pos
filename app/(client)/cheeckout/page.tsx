"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import './cheeckout.css';
interface PanierItem {
  id: number;
  nom: string;
  prix: number;
  quantite: number;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<PanierItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [client, setClient] = useState<any>(null);

  useEffect(() => {
    const savedClient = localStorage.getItem("client");
    if (!savedClient) {
      router.push("/login");
      return;
    }
    setClient(JSON.parse(savedClient));

    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, [router]);

  const totalPanier = cart.reduce((sum, item) => sum + item.prix * item.quantite, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (cart.length === 0) {
      setError("Votre panier est vide");
      setLoading(false);
      return;
    }

    const commandeData = {
      clientId: client.id,
      lignes: cart.map((item) => ({
        repasId: item.id,
        quantite: item.quantite,
      })),
    };

    try {
      const response = await fetch("http://localhost:8080/api/commandes/passer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(commandeData),
      });

      if (response.ok) {
        localStorage.removeItem("cart");
        alert("✅ Commande passée avec succès !");
        router.push("/commandes");
      } else {
        const errorMsg = await response.text();
        setError(errorMsg || "Erreur lors de la commande");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  if (!client) return <div>Chargement...</div>;

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>📝 Validation de la commande</h1>
      </div>

      <div className="checkout-content">
        <div className="checkout-section">
          <h2>👤 Informations de livraison</h2>
          <p><strong>Nom :</strong> {client.nom}</p>
          <p><strong>Email :</strong> {client.email}</p>
          <p><strong>Téléphone :</strong> {client.telephone}</p>
          <p><strong>Adresse :</strong> {client.adress}</p>
          <Link href="/panier" className="btn-modifier">Modifier</Link>
        </div>

        <div className="checkout-section">
          <h2>🛒 Votre commande</h2>
          {cart.map((item) => (
            <div key={item.id} className="checkout-item">
              <span>{item.nom}</span>
              <span>{item.quantite} x {item.prix} DH</span>
              <span>{(item.prix * item.quantite).toLocaleString()} DH</span>
            </div>
          ))}
          <div className="checkout-total">
            <strong>Total :</strong> {totalPanier.toLocaleString()} DH
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="checkout-actions">
          <Link href="/panier" className="btn-secondary">← Retour</Link>
          <button onClick={handleSubmit} className="btn-primary" disabled={loading || cart.length === 0}>
            {loading ? "Commande en cours..." : "✅ Confirmer"}
          </button>
        </div>
      </div>
    </div>
  );
}