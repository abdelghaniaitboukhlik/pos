"use client";
import { useCart } from "./CartContext";

export default function CartIcon({ onClick }) {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();

  return (
    <button onClick={onClick} className="cart-icon" aria-label="Panier">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
    </button>
  );
}