// Importation du composant Image de Next.js.
// Il permet d'optimiser automatiquement les images
// (compression, chargement intelligent, performances SEO).
import Image from "next/image";

// Importation du composant Link.
// Il permet de naviguer entre les pages sans recharger le site.
import Link from "next/link";


// =====================================
// Composant Hero
// =====================================

// Ce composant représente la bannière principale
// affichée en haut de la page d'accueil.
export default function Hero() {

  return (

    // Section principale du Hero.
    //
    // relative : permet de positionner les éléments absolus
    //            (l'image et le contenu).
    //
    // w-full : largeur = 100%.
    //
    // h-[420px] : hauteur fixe de 420 pixels.
    <section className="relative w-full h-[420px]">

      {/* ============================
          Image d'arrière-plan
      ============================ */}

      <Image

        // URL de l'image affichée.
        src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600"

        // Texte alternatif.
        // Important pour le référencement (SEO)
        // et les personnes utilisant un lecteur d'écran.
        alt="Image de couverture TechNews"

        // fill permet à l'image de remplir tout son conteneur.
        fill

        // priority indique à Next.js de charger cette image
        // immédiatement car elle est visible dès l'ouverture du site.
        priority

        // object-cover :
        // l'image remplit complètement la section
        // sans être déformée.
        className="object-cover"
      />


      {/* ============================
          Couche sombre + contenu
      ============================ */}

      <div

        className="
          absolute
          inset-0
          bg-black/50
          flex
          flex-col
          items-center
          justify-center
          text-center
          px-4
        "

      >

        {/* 
          absolute :
          positionnement absolu.

          inset-0 :
          top:0;
          right:0;
          bottom:0;
          left:0;

          La div couvre toute l'image.

          bg-black/50 :
          fond noir avec une opacité de 50%.

          flex :
          active Flexbox.

          flex-col :
          les éléments sont disposés verticalement.

          items-center :
          centre horizontalement.

          justify-center :
          centre verticalement.

          text-center :
          centre le texte.

          px-4 :
          ajoute un padding horizontal.
        */}


        {/* ============================
            Titre principal
        ============================ */}

        <h1

          className="
            text-white
            text-3xl
            md:text-4xl
            font-itim
            mb-4
          "

        >

          {/* 
            text-white :
            texte blanc.

            text-3xl :
            grande taille sur mobile.

            md:text-4xl :
            encore plus grand sur ordinateur.

            font-itim :
            utilise la police Itim.

            mb-4 :
            marge en dessous.
          */}

          Actualités du développement Web, IA et nouvelles technologies

        </h1>


        {/* ============================
            Description
        ============================ */}

        <p

          className="
            text-gray-200
            max-w-2xl
            mb-6
            font-merriweather
          "

        >

          {/* 
            text-gray-200 :
            texte gris clair.

            max-w-2xl :
            limite la largeur pour améliorer la lecture.

            mb-6 :
            espace sous le paragraphe.

            font-merriweather :
            utilise la police Merriweather.
          */}

          TechNews est un site d'actualités consacré au développement Web
          et à l'intelligence artificielle.

        </p>


        {/* ============================
            Boutons
        ============================ */}

        {/* 
          Flexbox pour aligner les deux boutons côte à côte.
          gap-4 : espace entre eux.
        */}
        <div className="flex gap-4">


          {/* ===== Bouton Actualités ===== */}

          <Link

            href="/news"

            className="
              bg-primary
              text-white
              px-6
              py-3
              rounded-md
              font-semibold
              hover:opacity-90
              transition
            "

          >

            {/* 
              bg-primary :
              couleur principale.

              text-white :
              texte blanc.

              px-6 :
              padding horizontal.

              py-3 :
              padding vertical.

              rounded-md :
              coins arrondis.

              font-semibold :
              texte semi-gras.

              hover:opacity-90 :
              légère transparence au survol.

              transition :
              animation fluide.
            */}

            Lire les Actus

          </Link>


          {/* ===== Bouton Abonnement ===== */}

          <Link

            href="/abonnement"

            className="
              bg-secondary
              text-gray-900
              px-6
              py-3
              rounded-md
              font-semibold
              hover:opacity-90
              transition
            "

          >

            S'abonner

          </Link>

        </div>

      </div>

    </section>
  );
}