// Importation du composant Image de Next.js.
// Il permet d'optimiser automatiquement les images
// (meilleures performances, chargement intelligent et SEO).
import Image from "next/image";

// Importation du composant Link de Next.js.
// Il permet de naviguer entre les pages sans recharger le site.
import Link from "next/link";


// =====================================
// Composant NewsCard
// =====================================

// Ce composant représente une carte d'actualité.
// Il reçoit un objet "post" contenant toutes les
// informations d'un article.
export default function NewsCard({ post }) {

  return (

    // Conteneur principal de la carte.
    //
    // bg-white : fond blanc.
    // rounded-lg : coins arrondis.
    // shadow-md : ombre.
    // overflow-hidden : masque tout ce qui dépasse.
    // flex flex-col : organisation verticale.
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">


      {/* ============================
          Image de l'article
      ============================ */}

      <Link

        // Lien vers la page de l'article.
        // Exemple :
        // /news/1
        // /news/5
        href={`/news/${post.id}`}

        // relative :
        // nécessaire pour utiliser Image avec fill.
        //
        // w-full :
        // largeur 100%.
        //
        // h-48 :
        // hauteur de 12rem (192px).
        className="relative w-full h-48 block"
      >

        <Image

          // Image provenant de l'objet post.
          src={post.image}

          // Texte alternatif.
          alt={post.title}

          // L'image remplit entièrement son conteneur.
          fill

          // L'image couvre toute la zone sans déformation.
          className="object-cover"

        />

      </Link>


      {/* ============================
          Contenu de la carte
      ============================ */}

      <div

        className="
          p-4
          flex
          flex-col
          flex-1
        "

      >

        {/* 
          p-4 :
          padding de 16px.

          flex-col :
          disposition verticale.

          flex-1 :
          permet au contenu de prendre
          toute la hauteur disponible.
        */}


        {/* ============================
            Catégorie
        ============================ */}

        <span

          className="
            inline-block
            bg-primary
            text-white
            text-xs
            px-2
            py-1
            rounded-md
            mb-2
            w-fit
          "

        >

          {/* 
            Badge affichant la catégorie
            de l'article.
          */}

          {post.category}

        </span>


        {/* ============================
            Titre
        ============================ */}

        <h3

          className="
            font-itim
            text-lg
            mb-2
          "

        >

          {/* 
            font-itim :
            police personnalisée.

            text-lg :
            taille du titre.

            mb-2 :
            espace sous le titre.
          */}

          {post.title}

        </h3>


        {/* ============================
            Résumé
        ============================ */}

        <p

          className="
            text-sm
            text-gray-600
            flex-1
            mb-4
          "

        >

          {/* 
            text-sm :
            petite taille.

            text-gray-600 :
            texte gris.

            flex-1 :
            pousse le bouton vers le bas.

            mb-4 :
            espace sous le résumé.
          */}

          {post.excerpt}

        </p>


        {/* ============================
            Auteur + Date
        ============================ */}

        <div

          className="
            flex
            items-center
            justify-between
            text-xs
            text-gray-500
            mb-3
          "

        >

          {/* Nom de l'auteur */}
          <span>{post.author}</span>

          {/* Date de publication */}
          <span>{post.publishedAt}</span>

        </div>


        {/* ============================
            Bouton Lire la suite
        ============================ */}

        <Link

          href={`/news/${post.id}`}

          className="
            bg-primary
            text-white
            text-center
            py-2
            rounded-md
            hover:opacity-90
            transition
          "

        >

          {/* 
            bg-primary :
            couleur du bouton.

            text-center :
            texte centré.

            py-2 :
            padding vertical.

            rounded-md :
            coins arrondis.

            hover:opacity-90 :
            effet au survol.

            transition :
            animation fluide.
          */}

          Lire la suite

        </Link>

      </div>

    </div>

  );
}