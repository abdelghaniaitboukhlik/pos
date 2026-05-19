"use client";
import { useCart } from "@/components/CartContext";
import Link from "next/link";
import NavbarClient from "@/components/NavBarClient";
import Footer from "@/components/Footer";
import "./Panier.css";

export default function PanierPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount,
  } = useCart();

  if (cart.length === 0) {
    return (
      <>
        <NavbarClient />
        <div className="panier-vide">
          <h1>Votre panier est vide</h1>
          <Link href="/menu" className="btn-retour-menu">
            Découvrir notre menu
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <NavbarClient />
      <div className="panier-container">
        <h1>Mon panier ({getItemCount()} articles)</h1>

        <div className="panier-content">
          <div className="panier-items">
            {cart.map((item) => (
              <div key={item.id} className="panier-item">
                <img src={item.image || "/placeholder.jpg"} alt={item.nom} />
                <div className="item-info">
                  <h3>{item.nom}</h3>
                  <p>{item.prix} DH</p>
                </div>
                <div className="item-quantite">
                  <button onClick={() => updateQuantity(item.id, item.quantite - 1)}>
                    -
                  </button>
                  <span>{item.quantite}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantite + 1)}>
                    +
                  </button>
                </div>
                <div className="item-total">{item.prix * item.quantite} DH</div>
                <button className="item-supprimer" onClick={() => removeFromCart(item.id)}>
                  🗑️
                </button>
              </div>
            ))}
          </div>

          <div className="panier-resume">
            <h2>Résumé</h2>
            <div className="resume-ligne">
              <span>Total</span>
              <strong>{getTotal()} DH</strong>
            </div>
            <Link href="/cheeckout">
              <button className="btn-commander">Valider la commande</button>
            </Link>
            <button className="btn-vider" onClick={clearCart}>
              Vider le panier
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}