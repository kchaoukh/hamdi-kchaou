
// Import du composant NewsList.
// Ce composant est chargé d'afficher une liste d'articles.
import NewsList from "@/components/NewsList";


// Import du tableau contenant toutes les actualités.
// Les données seront envoyées au composant NewsList.
import { news } from "@/data/news";



/*
|--------------------------------------------------------------------------
| Métadonnées de la page
|--------------------------------------------------------------------------
|
| Dans Next.js avec l'App Router, l'objet metadata permet
| de définir les informations SEO de cette page.
|
| Ces informations sont utilisées :
| - dans l'onglet du navigateur ;
| - par les moteurs de recherche ;
| - lors du partage de la page.
|
*/
export const metadata = {

  // Texte affiché dans le titre de l'onglet du navigateur
  title: "News | TechNews",


  // Description de la page pour le référencement naturel (SEO)
  description: "Toutes les actualités du développement Web et de l'IA",
};




/*
|--------------------------------------------------------------------------
| Composant principal de la page News
|--------------------------------------------------------------------------
|
| Cette fonction représente la page "/news".
|
| Son rôle est simplement d'afficher la liste complète
| des actualités disponibles.
|
*/
export default function NewsPage() {

  return (

    /*
    Conteneur principal de la page.

    Ici il n'y a pas encore de style Tailwind appliqué.
    Le composant NewsList gère l'affichage des articles.
    */
    <div>


      {/*
      ----------------------------------------------------------------------
      Utilisation du composant NewsList
      ----------------------------------------------------------------------

      posts={news}

      Envoie le tableau "news" comme propriété (props)
      au composant NewsList.

      Exemple :
      
      news = [
        {
          id: 1,
          title: "Nouvelle IA",
          excerpt: "Présentation..."
        },
        {
          id: 2,
          title: "Nouveau framework"
        }
      ]

      NewsList recevra ces données et affichera
      chaque article.
      */}
      <NewsList posts={news} />


    </div>
  );
}