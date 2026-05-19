"use client";  // ← AJOUTE CETTE LIGNE TOUT EN HAUT

import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import About from "../components/About";

export default function Home() {
  return (
    <>
      <Header />
      <div style={{ height: '80px' }}></div>

      <main>
        <div style={{ position: 'relative', minHeight: '100vh' }}>
          
          <img
            src="/body.png"
            alt="Ambiance Savora"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              position: 'absolute',
              top: 0,
              left: 0,
              zIndex: 0
            }}
          />
          
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.55)',
            zIndex: 1
          }}></div>
          
          <div style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            color: 'white',
            textAlign: 'center',
            gap: '2rem',
            padding: '20px'
          }}>
            <div>
              <p style={{ fontSize: 'clamp(1.2rem, 4vw, 1.8rem)', letterSpacing: '2px' }}>
                Bienvenue chez
              </p>
              <h1 style={{ 
                fontSize: 'clamp(3rem, 10vw, 5rem)', 
                fontFamily: 'Playfair Display, serif',
                marginTop: '0.5rem'
              }}>
                SAVORA
              </h1>
            </div>
            <Link href="/menu">
              <button style={{
                background: '#e67e22',
                color: 'white',
                border: 'none',
                padding: '14px 35px',
                borderRadius: '40px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
              }}>
                🍽️ Découvrir notre menu
              </button>
            </Link>
          </div>
        </div>
        
        <About />
      </main>
      
      <Footer />
    </>
  );
}