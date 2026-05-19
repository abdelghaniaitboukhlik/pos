// components/Header.tsx (avec image)
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import "./Header.css";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/menu", label: "Menu" },
    { href: "#about", label: "À propos" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className={`header ${isScrolled ? "header-scrolled" : ""}`}>
      <div className="header-container">
        {/* Logo avec image */}
        <Link href="/" className="logo">
          <img 
            src="/savora.png" 
            alt="Savora Logo" 
            style={{ width: '32px', height: '32px', objectFit: 'contain' }}
          />
          <span className="logo-text">
            <i>SAVORA</i>
          </span>
        </Link>

        {/* Navigation Desktop */}
        <nav className="nav-desktop">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Bouton Connexion Desktop */}
        <div className="desktop-login">
          <Link href="/login" className="btn-login">
             Connexion
          </Link>
        </div>

        {/* Bouton Hamburger Mobile */}
        <button
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Menu Mobile */}
      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        <div className="mobile-menu-content">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mobile-link"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="mobile-login"
            onClick={() => setIsMenuOpen(false)}
          >
            Connexion
          </Link>
        </div>
      </div>
    </header>
  );
}