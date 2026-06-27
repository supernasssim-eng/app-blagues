import { useState } from "react";

const blagues = [
  "Pourquoi les plongeurs plongent-ils toujours en arrière ? Parce que sinon ils tomberaient dans le bateau !",
  "Un homme entre dans une bibliothèque et demande un hamburger. Le bibliothécaire dit : Monsieur, ici c'est une bibliothèque ! L'homme chuchote : Désolé... un hamburger s'il vous plaît.",
  "Qu'est-ce qu'un canif ? Un petit fien !",
  "Pourquoi les informaticiens confondent-ils Halloween et Noël ? Parce que OCT 31 = DEC 25 !",
  "Comment appelle-t-on un chat tombé dans un pot de peinture le jour de Noël ? Un chat-peint de Noël !",
  "Qu'est-ce qu'un crocodile qui surveille les autres crocodiles ? Un crocodile-gardien !",
  "Pourquoi le scarabée est-il un bon informaticien ? Parce qu'il est coléoptère !",
  "Un patient dit au médecin : Docteur, j'ai l'impression d'être une poubelle. Le médecin répond : Ne dites pas des ordures pareilles !",
  "Qu'est-ce qu'un avocat dans une voiture ? Un chauffard !",
  "Pourquoi les éléphants n'utilisent pas d'ordinateurs ? Parce qu'ils ont peur des souris !"
];

function App() {
  const [blague, setBlague] = useState("Clique sur le bouton pour une blague ! 😄");
  const [chargement, setChargement] = useState(false);
  const [compteur, setCompteur] = useState(0);
  const [favorites, setFavorites] = useState([]);

  function nouvelleBlague() {
    setChargement(true);
    setTimeout(() => {
      const index = Math.floor(Math.random() * blagues.length);
      setBlague(blagues[index]);
      setCompteur(compteur + 1);
      setChargement(false);
    }, 600);
  }

  function sauvegarder() {
    if (blague === "Clique sur le bouton pour une blague ! 😄") return;
    if (favorites.includes(blague)) return;
    setFavorites([...favorites, blague]);
  }

  function supprimer(index) {
    setFavorites(favorites.filter((_, i) => i !== index));
  }

  return (
    <div style={{ minHeight: "100vh", background: "#1a1a2e", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "Segoe UI, sans-serif", padding: "20px" }}>
      <div style={{ width: "500px" }}>

        {/* Carte principale */}
        <div style={{ background: "white", borderRadius: "20px", padding: "40px", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.3)", marginBottom: "20px" }}>
          
          <h1 style={{ color: "#1a1a2e", marginBottom: "10px", fontSize: "28px" }}>
            😂 App de Blagues
          </h1>

          <p style={{ color: "#999", fontSize: "13px", marginBottom: "25px" }}>
            {compteur} blague(s) affichée(s)
          </p>

          <div style={{ background: "#f0eeff", borderRadius: "15px", padding: "30px", marginBottom: "20px", minHeight: "120px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ fontSize: "18px", color: "#333", lineHeight: "1.6" }}>
              {chargement ? "⏳ Chargement..." : blague}
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={nouvelleBlague}
              style={{ flex: 1, padding: "15px", background: "#6c63ff", color: "white", border: "none", borderRadius: "10px", fontSize: "16px", cursor: "pointer" }}
            >
              😂 Nouvelle blague
            </button>
            <button
              onClick={sauvegarder}
              style={{ padding: "15px 20px", background: "#ff6b6b", color: "white", border: "none", borderRadius: "10px", fontSize: "16px", cursor: "pointer" }}
            >
              ❤️
            </button>
          </div>
        </div>

        {/* Favorites */}
        {favorites.length > 0 && (
          <div style={{ background: "white", borderRadius: "20px", padding: "30px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
            <h2 style={{ color: "#1a1a2e", marginBottom: "20px", fontSize: "20px" }}>
              ❤️ Mes blagues favorites ({favorites.length})
            </h2>
            {favorites.map((b, index) => (
              <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", background: "#f8f8f8", borderRadius: "10px", marginBottom: "10px" }}>
                <p style={{ flex: 1, fontSize: "14px", color: "#333" }}>{b}</p>
                <button
                  onClick={() => supprimer(index)}
                  style={{ background: "none", border: "none", fontSize: "16px", cursor: "pointer" }}
                >🗑️</button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;