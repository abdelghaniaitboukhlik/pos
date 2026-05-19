"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [client, setClient] = useState(null);  // ← AJOUTER

  // Vérifier si client est connecté au chargement
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));
    
    // ← AJOUTER : Vérifier le client connecté
    const savedClient = localStorage.getItem("client");
    if (savedClient) {
      setClient(JSON.parse(savedClient));
    }
  }, []);

  // Sauvegarder le panier
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Fonction de connexion client
  const loginClient = (clientData) => {
    setClient(clientData);
    localStorage.setItem("client", JSON.stringify(clientData));
  };

  // Fonction de déconnexion
  const logoutClient = () => {
    setClient(null);
    localStorage.removeItem("client");
    setCart([]);  // Vider le panier à la déconnexion
  };

  // Ajouter au panier (avec vérification)
  const addToCart = (repas, quantite = 1) => {
    // ← AJOUTER LA VÉRIFICATION
    if (!client) {
      throw new Error("Veuillez vous connecter pour ajouter au panier");
    }
    
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === repas.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === repas.id ? { ...item, quantite: item.quantite + quantite } : item
        );
      }
      return [...prevCart, { ...repas, quantite }];
    });
  };

  // Retirer du panier
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Modifier quantité
  const updateQuantity = (id, quantite) => {
    if (quantite <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantite } : item))
    );
  };

  // Vider panier
  const clearCart = () => setCart([]);

  // Total
  const getTotal = () => cart.reduce((total, item) => total + item.prix * item.quantite, 0);

  // Nombre d'articles
  const getItemCount = () => cart.reduce((count, item) => count + item.quantite, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        client,
        loginClient,
        logoutClient,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotal,
        getItemCount,
        isAuthenticated: !!client,  // ← AJOUTER
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}