"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCart } from "./CartContext";
import { useRouter } from "next/navigation";

import "./NavBarClient.css";

export default function NavbarClient() {
  const [scrolled, setScrolled] = useState(false);
  const { getItemCount, isAuthenticated, client, logoutClient } = useCart();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogout = () => {
    logoutClient();
    router.push("/");
  };

  return (
    <nav className={`navbar-client ${scrolled ? "header-scrolled" : ""}`}>
      <div className="navbar-container">

        <Link href="/" className="logo">
          <Image src="/savora.png" alt="Savora Logo" width={40} height={40} />
          <span className="logo-text">
            <i>SAVORA</i>
          </span>
        </Link>

        <ul className="nav-links">
          <li>
            <Link href="/menu">Menu</Link>
          </li>
          <li>
            <Link href="/panier">
              Panier
              {getItemCount() > 0 && (
                <span className="cart-badge">{getItemCount()}</span>
              )}
            </Link>
          </li>
          
          {/* Affichage conditionnel */}
          {isAuthenticated ? (
            <>
              {/* ← AJOUT : Mes commandes */}
              <li>
                <Link href="/commandes">Mes commandes</Link>
              </li>
              <li>
                <span className="client-name">Bonjour, {client?.nom}</span>
              </li>
              <li>
                <button onClick={handleLogout} className="logout-btn">
                  Déconnexion
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/login">Connexion</Link>
              </li>
              <li>
                <Link href="/register">Inscription</Link>
              </li>
            </>
          )}
        </ul>

      </div>
    </nav>
  );
}