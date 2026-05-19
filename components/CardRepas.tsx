"use client";
import { useCart } from "./CartContext";
import { useRouter } from "next/navigation";  // ← AJOUTER
import "./CardRepas.css";

type Repas = {
  id: number;
  nom: string;
  description: string;
  prix: number;
  categorie: string;
  image: string;
};

type CardRepasProps = {
  repas: Repas;
};

export default function CardRepas({ repas }: CardRepasProps) {
  const { addToCart, isAuthenticated } = useCart();  // ← AJOUTER isAuthenticated
  const router = useRouter();  // ← AJOUTER

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      // Rediriger vers la page de connexion
      const confirm = window.confirm(
        "Veuillez vous connecter pour ajouter au panier. Aller à la page de connexion ?"
      );
      if (confirm) {
        router.push("/login");
      }
      return;
    }

    try {
      addToCart(repas, 1);
      alert(`${repas.nom} ajouté au panier !`);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="card-repas">
      <img src={repas.image} alt={repas.nom} className="card-image" />
      <div className="card-content">
        <span className="card-categorie">{repas.categorie}</span>
        <h2 className="card-title">{repas.nom}</h2>
        <p className="card-description">{repas.description}</p>
        <div className="card-footer">
          <span className="card-prix">{repas.prix} DH</span>
          <button className="card-button" onClick={handleAddToCart}>
            ajouter au panier
          </button>
        </div>
      </div>
    </div>
  );
}