// Import du composant NewsList.
// Ce composant est responsable d'afficher une liste d'actualités.
import NewsList from "@/components/NewsList";

// Import des données contenant toutes les actualités.
// Le tableau "news" est utilisé comme source de données.
import { news } from "@/data/news";

/*
|--------------------------------------------------------------------------
| Métadonnées de la page
|--------------------------------------------------------------------------
| Dans Next.js (App Router), l'objet metadata permet de définir les
| informations de la page utilisées par le navigateur et les moteurs
| de recherche (SEO).
*/
export const metadata = {
  // Titre affiché dans l'onglet du navigateur
  title: "Catalogue | TechNews",

  // Description de la page utilisée par les moteurs de recherche
  description: "Catalogue de toutes les actualités disponibles sur TechNews",
};

/*
|--------------------------------------------------------------------------
| Composant principal de la page Catalogue
|--------------------------------------------------------------------------
| Cette fonction représente la page "/catalogue".
| Elle affiche le titre de la page ainsi que la liste complète
| des actualités.
*/
export default function CataloguePage() {
  return (
    /*
    ------------------------------------------------------------------------
    Conteneur principal
    ------------------------------------------------------------------------
    max-w-6xl : largeur maximale du contenu.
    mx-auto   : centre le contenu horizontalement.
    px-4      : ajoute un espace intérieur horizontal.
    py-6      : ajoute un espace intérieur vertical.
    */
    <div className="max-w-6xl mx-auto px-4 py-6">

      {/* Titre principal de la page */}
      <h1 className="text-2xl font-itim text-primary mb-2 text-center">
        Catalogue des actualités
      </h1>

      {/*
      ------------------------------------------------------------------------
      Composant NewsList
      ------------------------------------------------------------------------

      posts={news}
      → Envoie toutes les actualités au composant NewsList.
      Le composant parcourra automatiquement le tableau "news"
      pour afficher chaque actualité.

      title={null}
      → Aucun titre supplémentaire ne sera affiché dans NewsList.
      Si une chaîne de caractères était passée, elle apparaîtrait
      comme titre au-dessus de la liste.
      */}
      <NewsList
        posts={news}
        title={null}
      />

    </div>
  );
}