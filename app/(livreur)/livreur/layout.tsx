"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

export default function LivreurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [livreur, setLivreur] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const isLoginPage = pathname === "/livreur/login";

  useEffect(() => {
    const savedLivreur = localStorage.getItem("livreur");
    if (!savedLivreur && !isLoginPage) {
      router.push("/livreur/login");
    } else if (savedLivreur) {
      setLivreur(JSON.parse(savedLivreur));
    }
    setLoading(false);
  }, [router, isLoginPage]);

  const handleLogout = () => {
    localStorage.removeItem("livreur");
    router.push("/livreur/login");
  };

  if (loading && !isLoginPage) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <div className="spinner"></div>
      </div>
    );
  }

  // Page login : pas de layout
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Layout pour les pages protégées
  return (
    <div className="livreur-layout">
      <nav className="livreur-navbar">
        <div className="livreur-nav-container">
          <Link href="/livreur/mes-livraisons" className="livreur-logo">
            🛵 Livreur
          </Link>
          <div className="livreur-nav-links">
            <Link href="/livreur/mes-livraisons">Mes livraisons</Link>
            <span className="livreur-name">Bonjour, {livreur?.nom || "Livreur"}</span>
            <button onClick={handleLogout} className="livreur-logout">
              Déconnexion
            </button>
          </div>
        </div>
      </nav>
      <main className="livreur-content">{children}</main>
    </div>
  );
}