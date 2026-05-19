"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import "./admin.css";
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [adminName, setAdminName] = useState("");
  const [loading, setLoading] = useState(true);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin && !isLoginPage) {
      router.push("/admin/login");
    } else if (admin) {
      const adminData = JSON.parse(admin);
      setAdminName(adminData.login || "Admin");
    }
    setLoading(false);
  }, [router, isLoginPage]);

  const handleLogout = () => {
    localStorage.removeItem("admin");
    router.push("/admin/login");
  };

  const menuItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: "📊" },
    { href: "/admin/repas", label: "Repas", icon: "🍕" },
    { href: "/admin/livreurs", label: "Livreurs", icon: "🛵" },
    { href: "/admin/commandes", label: "Commandes", icon: "📦" },
    { href: "/admin/commande-telephonique", label: "Commande Téléphonique", icon: "📞" },
  ];

  if (loading && !isLoginPage) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  // Page login sans layout
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Admin authentifié → afficher avec sidebar
  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <h2>{sidebarOpen ? "🍽️ Admin Panel" : "🍽️"}</h2>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="sidebar-toggle">
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link ${pathname === item.href ? "active" : ""}`}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <div className="header-title">
            <h1>Tableau de bord</h1>
          </div>
          <div className="header-user">
            <span>👋 Bonjour, {adminName}</span>
            <button onClick={handleLogout} className="logout-btn">
              Déconnexion
            </button>
          </div>
        </header>

        {/* Page content */}
        <div className="admin-content">{children}</div>
      </main>
    </div>
  );
}