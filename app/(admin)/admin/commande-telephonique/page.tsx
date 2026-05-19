"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Client {
  id: number;
  nom: string;
  email: string;
  telephone: string;
  adress: string;
}

interface Repas {
  id: number;
  nom: string;
  prix: number;
  categorie: string;
}

interface LignePanier {
  repasId: number;
  repasNom: string;
  quantite: number;
  prix: number;
}

export default function CommandeTelephoniquePage() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1: client, 2: panier, 3: validation
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Étape 1: Recherche client
  const [searchTerm, setSearchTerm] = useState("");
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showNewClientForm, setShowNewClientForm] = useState(false);

  // Nouveau client
  const [newClient, setNewClient] = useState({
    nom: "",
    email: "",
    telephone: "",
    adress: "",
    password: "client123",
  });

  // Étape 2: Panier
  const [repas, setRepas] = useState<Repas[]>([]);
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [selectedCategorie, setSelectedCategorie] = useState("");
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
      return;
    }
    fetchRepas();
    fetchCategories();
  }, [router]);

  const fetchRepas = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/repas");
      const data = await response.json();
      setRepas(data);
    } catch (err) {
      console.error("Erreur chargement repas", err);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/repas/categories");
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (err) {
      console.error("Erreur chargement catégories", err);
    }
  };

  const searchClients = async () => {
    if (searchTerm.length < 2) return;
    try {
      const response = await fetch("http://localhost:8080/api/clients");
      const allClients = await response.json();
      const filtered = allClients.filter(
        (c: Client) =>
          c.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.telephone.includes(searchTerm) ||
          c.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setClients(filtered);
    } catch (err) {
      console.error("Erreur recherche clients", err);
    }
  };

  const createClient = async () => {
    if (!newClient.nom || !newClient.email || !newClient.telephone || !newClient.adress) {
      setError("Veuillez remplir tous les champs");
      return false;
    }

    try {
      const response = await fetch("http://localhost:8080/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newClient),
      });

      if (response.ok) {
        const client = await response.json();
        setSelectedClient(client);
        setShowNewClientForm(false);
        setError("");
        return true;
      } else {
        setError("Erreur lors de la création du client");
        return false;
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
      return false;
    }
  };

  const ajouterAuPanier = (repasId: number, repasNom: string, prix: number) => {
    const existing = panier.find((item) => item.repasId === repasId);
    if (existing) {
      setPanier(
        panier.map((item) =>
          item.repasId === repasId
            ? { ...item, quantite: item.quantite + 1 }
            : item
        )
      );
    } else {
      setPanier([...panier, { repasId, repasNom, quantite: 1, prix }]);
    }
  };

  const modifierQuantite = (repasId: number, nouvelleQuantite: number) => {
    if (nouvelleQuantite <= 0) {
      setPanier(panier.filter((item) => item.repasId !== repasId));
    } else {
      setPanier(
        panier.map((item) =>
          item.repasId === repasId ? { ...item, quantite: nouvelleQuantite } : item
        )
      );
    }
  };

  const supprimerLigne = (repasId: number) => {
    setPanier(panier.filter((item) => item.repasId !== repasId));
  };

  const totalPanier = panier.reduce(
    (sum, item) => sum + item.prix * item.quantite,
    0
  );

  const validerCommande = async () => {
    if (!selectedClient) {
      setError("Aucun client sélectionné");
      return;
    }
    if (panier.length === 0) {
      setError("Ajoutez au moins un repas");
      return;
    }

    setLoading(true);
    setError("");

    const commandeData = {
      clientId: selectedClient.id,
      lignes: panier.map((item) => ({
        repasId: item.repasId,
        quantite: item.quantite,
      })),
    };

    try {
      const response = await fetch(
        "http://localhost:8080/api/admin/commandes/telephonique",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(commandeData),
        }
      );

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/admin/commandes");
        }, 2000);
      } else {
        const errorMsg = await response.text();
        setError(errorMsg || "Erreur lors de la création de la commande");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  const resetCommande = () => {
    setStep(1);
    setSelectedClient(null);
    setPanier([]);
    setSearchTerm("");
    setClients([]);
    setShowNewClientForm(false);
    setSuccess(false);
    setError("");
  };

  // Filtrer les repas par catégorie
  const filteredRepas = selectedCategorie
    ? repas.filter((r) => r.categorie === selectedCategorie)
    : repas;

  return (
    <div className="telephonique-container">
      <div className="telephonique-header">
        <h1>📞 Commande téléphonique</h1>
        <p>Créez une commande pour un client qui appelle par téléphone</p>
      </div>

      {/* Indicateur d'étapes */}
      <div className="steps-indicator">
        <div className={`step ${step >= 1 ? "active" : ""}`}>
          <div className="step-number">1</div>
          <div className="step-label">Client</div>
        </div>
        <div className={`step-line ${step >= 2 ? "active" : ""}`}></div>
        <div className={`step ${step >= 2 ? "active" : ""}`}>
          <div className="step-number">2</div>
          <div className="step-label">Panier</div>
        </div>
        <div className={`step-line ${step >= 3 ? "active" : ""}`}></div>
        <div className={`step ${step >= 3 ? "active" : ""}`}>
          <div className="step-number">3</div>
          <div className="step-label">Validation</div>
        </div>
      </div>

      {/* Message de succès */}
      {success && (
        <div className="success-message">
          ✅ Commande créée avec succès ! Redirection...
        </div>
      )}

      {/* Message d'erreur */}
      {error && <div className="error-message">{error}</div>}

      {/* ÉTAPE 1 : Sélection client */}
      {step === 1 && (
        <div className="telephonique-step">
          <h2>👤 Sélectionner un client</h2>

          <div className="client-search">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Rechercher par nom, email ou téléphone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button onClick={searchClients} className="btn-primary">
                Rechercher
              </button>
            </div>

            {clients.length > 0 && (
              <div className="client-list">
                {clients.map((client) => (
                  <div
                    key={client.id}
                    className={`client-card ${
                      selectedClient?.id === client.id ? "selected" : ""
                    }`}
                    onClick={() => setSelectedClient(client)}
                  >
                    <div className="client-info">
                      <strong>{client.nom}</strong>
                      <span>{client.telephone}</span>
                      <span className="client-email">{client.email}</span>
                    </div>
                    {selectedClient?.id === client.id && (
                      <span className="check-mark">✓</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="client-actions">
              <button
                onClick={() => setShowNewClientForm(!showNewClientForm)}
                className="btn-secondary"
              >
                {showNewClientForm ? "← Annuler" : "+ Nouveau client"}
              </button>
            </div>

            {showNewClientForm && (
              <div className="new-client-form">
                <h3>Nouveau client</h3>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Nom complet *"
                    value={newClient.nom}
                    onChange={(e) =>
                      setNewClient({ ...newClient, nom: e.target.value })
                    }
                  />
                  <input
                    type="email"
                    placeholder="Email *"
                    value={newClient.email}
                    onChange={(e) =>
                      setNewClient({ ...newClient, email: e.target.value })
                    }
                  />
                  <input
                    type="tel"
                    placeholder="Téléphone *"
                    value={newClient.telephone}
                    onChange={(e) =>
                      setNewClient({ ...newClient, telephone: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Adresse *"
                    value={newClient.adress}
                    onChange={(e) =>
                      setNewClient({ ...newClient, adress: e.target.value })
                    }
                  />
                </div>
                <button onClick={createClient} className="btn-primary">
                  Créer et sélectionner
                </button>
              </div>
            )}
          </div>

          <div className="step-actions">
            <button
              onClick={() => router.push("/admin/dashboard")}
              className="btn-secondary"
            >
              Annuler
            </button>
            <button
              onClick={() => {
                if (selectedClient) {
                  setStep(2);
                } else {
                  setError("Veuillez sélectionner un client");
                }
              }}
              className="btn-primary"
              disabled={!selectedClient}
            >
              Continuer →
            </button>
          </div>
        </div>
      )}

      {/* ÉTAPE 2 : Panier */}
      {step === 2 && (
        <div className="telephonique-step">
          <div className="client-info-bar">
            <strong>Client :</strong> {selectedClient?.nom} -{" "}
            {selectedClient?.telephone}
            <button onClick={() => setStep(1)} className="btn-change">
              Changer
            </button>
          </div>

          <h2>🍽️ Menu</h2>

          {/* Filtres catégories */}
          <div className="categorie-filters">
            <button
              className={`categorie-btn ${!selectedCategorie ? "active" : ""}`}
              onClick={() => setSelectedCategorie("")}
            >
              Tous
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`categorie-btn ${
                  selectedCategorie === cat ? "active" : ""
                }`}
                onClick={() => setSelectedCategorie(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Liste des repas */}
          <div className="repas-grid">
            {filteredRepas.map((r) => (
              <div key={r.id} className="repas-card-mini">
                <div className="repas-info">
                  <strong>{r.nom}</strong>
                  <span>{r.prix.toLocaleString()} DH</span>
                </div>
                <button
                  onClick={() => ajouterAuPanier(r.id, r.nom, r.prix)}
                  className="btn-add"
                >
                  +
                </button>
              </div>
            ))}
          </div>

          {/* Panier */}
          <div className="panier-section">
            <h3>🛒 Panier</h3>
            {panier.length === 0 ? (
              <p className="empty-panier">Aucun repas ajouté</p>
            ) : (
              <>
                <div className="panier-list">
                  {panier.map((item) => (
                    <div key={item.repasId} className="panier-item">
                      <span className="item-name">{item.repasNom}</span>
                      <div className="item-controls">
                        <button
                          onClick={() =>
                            modifierQuantite(item.repasId, item.quantite - 1)
                          }
                        >
                          -
                        </button>
                        <span>{item.quantite}</span>
                        <button
                          onClick={() =>
                            modifierQuantite(item.repasId, item.quantite + 1)
                          }
                        >
                          +
                        </button>
                        <span className="item-price">
                          {(item.prix * item.quantite).toLocaleString()} DH
                        </span>
                        <button
                          onClick={() => supprimerLigne(item.repasId)}
                          className="btn-remove"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="panier-total">
                  <strong>Total :</strong> {totalPanier.toLocaleString()} DH
                </div>
              </>
            )}
          </div>

          <div className="step-actions">
            <button onClick={() => setStep(1)} className="btn-secondary">
              ← Retour
            </button>
            <button
              onClick={() => {
                if (panier.length > 0) {
                  setStep(3);
                } else {
                  setError("Ajoutez au moins un repas");
                }
              }}
              className="btn-primary"
              disabled={panier.length === 0}
            >
              Valider la commande →
            </button>
          </div>
        </div>
      )}

      {/* ÉTAPE 3 : Validation */}
      {step === 3 && (
        <div className="telephonique-step">
          <h2>✅ Vérification et validation</h2>

          <div className="validation-section">
            <div className="validation-card">
              <h3>👤 Client</h3>
              <p>
                <strong>{selectedClient?.nom}</strong>
              </p>
              <p>{selectedClient?.telephone}</p>
              <p>{selectedClient?.adress}</p>
            </div>

            <div className="validation-card">
              <h3>🛒 Contenu de la commande</h3>
              {panier.map((item) => (
                <div key={item.repasId} className="validation-item">
                  <span>
                    {item.repasNom} x {item.quantite}
                  </span>
                  <span>{(item.prix * item.quantite).toLocaleString()} DH</span>
                </div>
              ))}
              <div className="validation-total">
                <strong>Total :</strong> {totalPanier.toLocaleString()} DH
              </div>
            </div>

            <div className="validation-card">
              <h3>📝 Informations</h3>
              <p>Type: <strong>Commande téléphonique</strong></p>
              <p>Statut initial: <strong>En attente</strong></p>
            </div>
          </div>

          <div className="step-actions">
            <button onClick={() => setStep(2)} className="btn-secondary">
              ← Modifier
            </button>
            <button
              onClick={validerCommande}
              className="btn-primary"
              disabled={loading}
            >
              {loading ? "Création en cours..." : "✅ Confirmer la commande"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}