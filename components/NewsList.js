// Importation du composant NewsCard.
// Ce composant sera utilisé pour afficher
// chaque article sous forme de carte.
import NewsCard from "./NewsCard";


// =====================================
// Composant NewsList
// =====================================

// Ce composant affiche une liste d'articles.
//
// Il reçoit deux paramètres :
//
// posts : tableau contenant les articles.
//
// title : titre optionnel de la section.
// Si aucun titre n'est envoyé,
// "Dernières Actualités" sera utilisé par défaut.
export default function NewsList({
  posts,
  title = "Dernières Actualités"
}) {

  return (

    // Section principale contenant la liste des actualités.
    //
    // max-w-6xl :
    // largeur maximale du contenu.
    //
    // mx-auto :
    // centre horizontalement.
    //
    // px-4 :
    // espace horizontal intérieur.
    //
    // py-10 :
    // espace vertical intérieur.
    <section className="max-w-6xl mx-auto px-4 py-10">


      {/* ============================
          Titre de la section
      ============================ */}

      {
        // Vérifie si un titre existe.
        // Si title est vide ou null,
        // le titre ne sera pas affiché.
        title && (

          <h2

            className="
              text-2xl
              font-itim
              text-primary
              mb-6
              text-center
            "

          >

            {/* 
              text-2xl :
              taille du texte.

              font-itim :
              utilise la police personnalisée.

              text-primary :
              couleur principale.

              mb-6 :
              espace sous le titre.

              text-center :
              texte centré.
            */}

            {title}

          </h2>

        )
      }


      {/* ============================
          Grille des articles
      ============================ */}

      <div

        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
        "

      >

        {/* 
          grid :
          active CSS Grid.

          grid-cols-1 :
          1 colonne sur mobile.

          md:grid-cols-2 :
          2 colonnes sur tablette.

          lg:grid-cols-3 :
          3 colonnes sur ordinateur.

          gap-6 :
          espace entre les cartes.
        */}


        {/* 
          map() parcourt le tableau posts.

          Pour chaque article,
          on crée un composant NewsCard.
        */}
        {posts.map((post) => (

          <NewsCard

            // key permet à React d'identifier
            // chaque élément de manière unique.
            key={post.id}

            // Envoi des données de l'article
            // au composant NewsCard.
            post={post}

          />

        ))}

      </div>


    </section>

  );
}