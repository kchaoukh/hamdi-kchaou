
// Import du composant qui affiche les détails d'une actualité.
// Ce composant reçoit une actualité et affiche son contenu.
import NewsDetailsCard from "@/components/NewsDetailsCard";


// Import du tableau contenant toutes les actualités.
// Les données sont utilisées pour rechercher l'article demandé.
import { news } from "@/data/news";


// Fonction fournie par Next.js permettant d'afficher automatiquement
// une page 404 lorsque la ressource demandée n'existe pas.
import { notFound } from "next/navigation";



/*
|--------------------------------------------------------------------------
| Génération des paramètres statiques
|--------------------------------------------------------------------------
|
| Cette fonction permet à Next.js de connaître à l'avance
| toutes les pages dynamiques à générer.
|
| Exemple :
| Si les articles ont les IDs :
| 1, 2, 3
|
| Next.js va générer :
| /news/1
| /news/2
| /news/3
|
*/
export function generateStaticParams() {

  return news.map((post) => ({

    /*
    L'URL dynamique utilise "id".

    String(post.id) transforme l'identifiant en texte.
    
    Exemple :
    id: 1 devient id: "1"
    */
    id: String(post.id),

  }));
}




/*
|--------------------------------------------------------------------------
| Génération dynamique des métadonnées SEO
|--------------------------------------------------------------------------
|
| Cette fonction permet de modifier le titre et la description
| de chaque page d'article.
|
| Exemple :
| Article "Nouvelle technologie IA"
|
| Titre navigateur :
| Nouvelle technologie IA | TechNews
|
*/
export async function generateMetadata({ params }) {


  /*
  Récupération de l'identifiant présent dans l'URL.

  Exemple :
  URL : /news/5

  params contient :
  { id: "5" }
  */
  const { id } = await params;



  /*
  Recherche de l'article correspondant à l'identifiant.

  find() parcourt le tableau news et retourne
  le premier élément qui correspond.
  */
  const post = news.find(
    (p) => String(p.id) === id
  );



  /*
  Si aucun article n'est trouvé,
  aucune métadonnée particulière n'est retournée.
  */
  if (!post) return {};



  /*
  Création des informations SEO de la page.
  */
  return {

    // Titre affiché dans l'onglet du navigateur
    title: `${post.title} | TechNews`,


    // Description utilisée par les moteurs de recherche
    description: post.excerpt,
  };
}




/*
|--------------------------------------------------------------------------
| Page des détails d'une actualité
|--------------------------------------------------------------------------
|
| Cette page correspond à une route dynamique.
|
| Exemple :
| /news/1
| /news/2
|
| Le paramètre "id" permet de récupérer l'article demandé.
|
*/
export default async function NewsDetailsPage({ params }) {



  /*
  Récupération de l'identifiant depuis l'URL.
  */
  const { id } = await params;



  /*
  Recherche de l'article correspondant dans le tableau news.
  */
  const post = news.find(
    (p) => String(p.id) === id
  );



  /*
  Si l'article n'existe pas :
  
  - Next.js arrête l'exécution.
  - Une page 404 est affichée automatiquement.
  */
  if (!post) {
    notFound();
  }



  /*
  Affichage de la page.

  Le composant NewsDetailsCard reçoit l'article
  trouvé grâce à la prop "post".
  */
  return (

    <div className="py-10 px-4">

      <NewsDetailsCard post={post} />

    </div>

  );
}