
"use client";

import "./About.css";
import Image from "next/image";
export default function About() {
  return (
    <section className="about">

      <div className="about-container">

        <h1 id="about">À propos de Savora</h1>

        <p>
          Chez <span>Savora</span>, nous croyons que chaque repas est une
          célébration des sens.
        </p>

        <p>
          Notre cuisine met à l’honneur des produits frais,
          locaux et de saison, sublimés par des techniques
          traditionnelles et une touche de créativité.
        </p>

        <p>
          Que ce soit pour un dîner en amoureux, un repas entre amis
          ou une occasion spéciale, notre équipe vous accueille
          dans un cadre chaleureux et raffiné.
        </p>

        <h2>Savora : savourez l’instant.</h2>
         <hr />
        
      </div>

    </section>
  );
}