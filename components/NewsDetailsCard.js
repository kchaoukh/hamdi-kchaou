// Importation du composant Image de Next.js.
// Il optimise automatiquement les images
// (compression, chargement intelligent, SEO).
import Image from "next/image";


// =====================================
// Composant NewsDetailsCard
// =====================================

// Ce composant affiche les informations complètes
// d'un article de presse.
//
// Il reçoit un objet "post" contenant
// toutes les informations de l'article.
export default function NewsDetailsCard({ post }) {

  return (

    // Élément HTML <article>.
    // Il représente un contenu autonome (un article).
    //
    // max-w-3xl : largeur maximale.
    // mx-auto : centre horizontalement.
    // bg-white : fond blanc.
    // rounded-lg : coins arrondis.
    // shadow-md : ombre.
    // overflow-hidden : masque ce qui dépasse.
    // mb-16 : marge inférieure.
    <article className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden mb-16">


      {/* ============================
          Image principale
      ============================ */}

      {/* 
        Conteneur de l'image.

        relative :
        obligatoire pour utiliser fill.

        w-full :
        largeur 100%.

        h-72 :
        hauteur de 18rem (288px).
      */}
      <div className="relative w-full h-72">

        <Image

          // Image provenant de l'article.
          src={post.image}

          // Texte alternatif.
          alt={post.title}

          // L'image remplit entièrement le conteneur.
          fill

          // L'image couvre tout l'espace sans déformation.
          className="object-cover"

        />

      </div>


      {/* ============================
          Contenu de l'article
      ============================ */}

      {/* 
        p-6 :
        padding intérieur de 24px.
      */}
      <div className="p-6">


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
            mb-3
            w-fit
          "

        >

          {/* 
            Affiche la catégorie
            de l'article.
          */}

          {post.category}

        </span>


        {/* ============================
            Titre
        ============================ */}

        <h1

          className="
            font-itim
            text-2xl
            md:text-3xl
            mb-3
          "

        >

          {/* 
            font-itim :
            police personnalisée.

            text-2xl :
            taille sur mobile.

            md:text-3xl :
            taille plus grande sur ordinateur.

            mb-3 :
            marge sous le titre.
          */}

          {post.title}

        </h1>


        {/* ============================
            Auteur et date
        ============================ */}

        <div

          className="
            flex
            items-center
            justify-between
            text-sm
            text-gray-500
            mb-6
          "

        >

          {/* Nom de l'auteur */}
          <span>
            Par {post.author}
          </span>

          {/* Date de publication */}
          <span>
            {post.publishedAt}
          </span>

        </div>


        {/* ============================
            Contenu de l'article
        ============================ */}

        <p

          className="
            text-gray-700
            leading-relaxed
          "

        >

          {/* 
            text-gray-700 :
            texte gris foncé.

            leading-relaxed :
            augmente l'espacement entre les lignes
            pour améliorer la lecture.
          */}

          {post.content}

        </p>

      </div>

    </article>

  );
}