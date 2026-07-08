// Importation du composant Hero.
// Le symbole @ représente le dossier racine du projet.
// Le composant Hero se trouve dans le dossier components.
import Hero from "@/components/Hero";

// Déclaration et exportation du composant Home.
// Ce composant représente la page d'accueil du site.
// Dans Next.js (App Router), le fichier page.js est rendu automatiquement
// lorsqu'un utilisateur visite la route "/".
export default function Home() {

  // Le composant retourne le contenu qui sera affiché à l'écran.
  return (

    // Conteneur principal de la page.
    // Ici, il sert simplement à envelopper le composant Hero.
    // Vous pourrez plus tard lui ajouter des classes CSS ou d'autres composants.
    <div>

      {/* 
        Affichage du composant Hero.

        Le composant Hero est généralement la première section visible
        d'une page d'accueil.

        Il peut contenir par exemple :
        - un grand titre,
        - un sous-titre,
        - une image,
        - un bouton d'appel à l'action,
        - une bannière.
      */}
      <Hero />

    </div>
  );
}