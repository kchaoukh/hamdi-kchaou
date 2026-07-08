// Importation des polices Google via Next.js.
// next/font/google permet d'optimiser automatiquement les polices
// (chargement rapide, optimisation et suppression du flash de texte).
import { Itim, Merriweather } from "next/font/google";

// Importation du fichier CSS global.
// Ce fichier contient les styles appliqués à toute l'application.
import "./globals.css";

// Importation de la barre de navigation.
// Ce composant sera affiché sur toutes les pages du site.
import NavBar from "@/components/NavBar";

// Importation du pied de page.
// Ce composant sera également présent sur toutes les pages.
import Footer from "@/components/Footer";


// ==============================
// Configuration de la police Itim
// ==============================

// Création d'une instance de la police Google Itim.
const itim = Itim({

  // Charge uniquement les caractères latins
  // afin de réduire la taille du téléchargement.
  subsets: ["latin"],

  // Itim ne possède qu'une seule épaisseur : 400 (Regular).
  weight: "400",

  // Création d'une variable CSS personnalisée.
  // Cette variable pourra être utilisée dans globals.css
  // Exemple :
  // font-family: var(--font-itim);
  variable: "--font-itim",
});


// =====================================
// Configuration de la police Merriweather
// =====================================

// Création d'une instance de la police Merriweather.
const merriweather = Merriweather({

  // Chargement des caractères latins uniquement.
  subsets: ["latin"],

  // Chargement de plusieurs épaisseurs.
  // 300 = Light
  // 400 = Regular
  // 700 = Bold
  weight: ["300", "400", "700"],

  // Variable CSS utilisée dans toute l'application.
  variable: "--font-merriweather",
});


// =====================================
// Métadonnées du site
// =====================================

// Cet objet est utilisé automatiquement par Next.js.
// Il permet de définir les informations de la page HTML
// comme le titre et la description visibles dans Google.
export const metadata = {

  // Titre affiché dans l'onglet du navigateur
  // et utilisé par les moteurs de recherche.
  title: "Actualités du développement Web, IA et nouvelles technologies",

  // Description SEO.
  // Elle apparaît souvent sous le titre dans les résultats Google.
  description:
    "TechNews est un site d'actualités consacré au développement Web et à l'intelligence artificielle",
};


// =====================================
// Composant RootLayout
// =====================================

// Ce composant est le layout principal de l'application.
// Toutes les pages seront automatiquement affichées
// à l'intérieur de ce layout.
export default function RootLayout({ children }) {

  // children représente le contenu de chaque page.
  // Exemple :
  // page.js -> sera affiché à l'emplacement {children}

  return (

    // Élément HTML principal.
    // lang="fr" indique que la langue du site est le français.
    <html lang="fr">

      {/* Corps du document HTML */}
      <body

        // Ajout des variables CSS des deux polices.
        // Les variables seront accessibles dans tout le projet.
        className={`${itim.variable} ${merriweather.variable}`}
      >

        {/* ============================
            Barre de navigation
            Visible sur toutes les pages
        ============================= */}
        <NavBar />

        {/* ============================
            Contenu principal
            Toutes les pages seront
            affichées ici.
        ============================= */}
        <main>
          {children}
        </main>

        {/* ============================
            Pied de page
            Visible sur toutes les pages
        ============================= */}
        <Footer />

      </body>
    </html>
  );
}