// Importation du composant Link de Next.js.
// Il permet de naviguer entre les pages sans recharger
// toute l'application (navigation côté client).
import Link from "next/link";


// =====================================
// Tableau contenant les liens du menu
// =====================================

// Chaque objet représente un lien de navigation.
//
// href  : chemin de la page.
// label : texte affiché dans le menu.
const links = [
  { href: "/", label: "Accueil" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/abonnement", label: "Abonnement" },
  { href: "/contact", label: "Contact" },
];


// =====================================
// Composant NavBar
// =====================================

// Ce composant représente la barre de navigation
// affichée en haut de toutes les pages.
export default function NavBar() {

  return (

    // Élément HTML <nav>.
    //
    // bg-primary : couleur de fond principale.
    // text-white : texte blanc.
    // shadow-md : ajoute une ombre sous la barre.
    <nav className="bg-primary text-white shadow-md">

      {/* 
        Conteneur principal.

        max-w-6xl :
        largeur maximale du contenu.

        mx-auto :
        centre le contenu horizontalement.

        flex :
        active Flexbox.

        items-center :
        aligne les éléments verticalement.

        justify-between :
        espace les éléments à gauche et à droite.

        px-4 :
        padding horizontal.

        py-3 :
        padding vertical.
      */}
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">


        {/* ============================
            Logo du site
        ============================ */}

        {/* 
          Le logo est également un lien.

          Lorsque l'utilisateur clique dessus,
          il revient à la page d'accueil.
        */}
        <Link
          href="/"
          className="flex items-center gap-2"
        >

          {/* 
            flex :
            aligne le logo et le texte.

            items-center :
            centre verticalement.

            gap-2 :
            espace entre le logo et le texte.
          */}


          {/* ============================
              Icône du logo
          ============================ */}

          <span

            className="
              w-9
              h-9
              rounded-full
              bg-secondary
              flex
              items-center
              justify-center
              font-bold
              text-primary
            "

          >

            {/* 
              w-9 / h-9 :
              largeur et hauteur de 36px.

              rounded-full :
              transforme le carré en cercle.

              bg-secondary :
              couleur de fond.

              flex :
              centre le contenu.

              items-center :
              centrage vertical.

              justify-center :
              centrage horizontal.

              font-bold :
              texte en gras.

              text-primary :
              couleur des lettres.
            */}

            TN

          </span>


          {/* ============================
              Nom du site
          ============================ */}

          <span

            className="
              text-2xl
              font-itim
            "

          >

            {/* 
              text-2xl :
              taille du texte.

              font-itim :
              police personnalisée Itim.
            */}

            TechNews

          </span>

        </Link>


        {/* ============================
            Menu de navigation
        ============================ */}

        <ul

          className="
            flex
            items-center
            gap-6
            menu-link
          "

        >

          {/* 
            flex :
            affiche les liens horizontalement.

            items-center :
            aligne verticalement.

            gap-6 :
            espace entre les liens.

            menu-link :
            classe CSS personnalisée
            définie dans globals.css.
          */}


          {/* 
            map() parcourt le tableau links.

            Pour chaque élément,
            React crée automatiquement
            un élément <li>.
          */}
          {links.map((link) => (

            <li key={link.href}>

              {/* 
                key :
                identifiant unique utilisé par React.
              */}

              <Link

                href={link.href}

                className="
                  hover:text-secondary
                  transition-colors
                "

              >

                {/* 
                  hover:text-secondary :
                  change la couleur du texte
                  lorsque la souris passe dessus.

                  transition-colors :
                  animation fluide du changement
                  de couleur.
                */}

                {link.label}

              </Link>

            </li>

          ))}

        </ul>

      </div>

    </nav>
  );
}