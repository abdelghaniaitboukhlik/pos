"use client";
import { useCart } from "./CartContext";
import Link from "next/link";
import Image from "next/image";

export default function CartDrawer() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getTotal,
    getItemCount,
    isOpen,
    setIsOpen,
  } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="cart-overlay" onClick={() => setIsOpen(false)} />
      
      {/* Drawer */}
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>Mon panier ({getItemCount()} articles)</h2>
          <button className="cart-close" onClick={() => setIsOpen(false)}>
            ✕
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="cart-empty">Votre panier est vide</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.nom}</h4>
                  <p>{item.prix} FCFA</p>
                </div>
                
                <div className="cart-item-actions">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantite - 1)}
                  >
                    -
                  </button>
                  <span>{item.quantite}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantite + 1)}
                  >
                    +
                  </button>
                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <>
            <div className="cart-total">
              <span>Total :</span>
              <strong>{getTotal()} FCFA</strong>
            </div>
            <Link href="/cheeckout" onClick={() => setIsOpen(false)}>
              <button className="cart-checkout-btn">Valider la commande</button>
            </Link>
          </>
        )}
      </div>
    </>
  );
}