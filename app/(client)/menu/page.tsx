"use client";

import { useEffect, useState } from "react";

import CardRepas from "@/components/CardRepas";
import Footer from "@/components/Footer";
import NavbarClient from "@/components/NavBarClient";

import "./menu.css";

export default function Menu() {

  const [repasList, setRepasList] = useState([]);
  const [categorie, setCategorie] = useState("Tous");

  useEffect(() => {

    async function fetchRepas() {

      let url = "http://localhost:8080/api/repas";

      if (categorie !== "Tous") {
        url = `http://localhost:8080/api/repas/categorie/${categorie}`;
      }

      const res = await fetch(url);

      const data = await res.json();

      setRepasList(data);
    }

    fetchRepas();

  }, [categorie]);

  return (
    <>
      <NavbarClient />

      <div className="menu-page">

        <aside className="menu-sidebar">

          <h2>Catégories</h2>

          <button onClick={() => setCategorie("Tous")}>
            Tous
          </button>

          <button onClick={() => setCategorie("entree")}>
            Entrées
          </button>

          <button onClick={() => setCategorie("plats_principaux")}>
            Plats principaux
          </button>

          <button onClick={() => setCategorie("Desserts")}>
            Desserts
          </button>

          <button onClick={() => setCategorie("Boissons")}>
            Boissons
          </button>

        </aside>

        <div className="menu-container">

          {repasList.map((repas: any) => (
            <CardRepas
              key={repas.id}
              repas={repas}
            />
          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}