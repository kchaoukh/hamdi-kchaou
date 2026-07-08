// Importation du composant Link de Next.js.
// Link permet de naviguer entre les pages sans recharger toute l'application,
// ce qui rend la navigation plus rapide.
import Link from "next/link";


// =====================================
// Tableau contenant les liens du footer
// =====================================

// Chaque objet représente un lien de navigation.
// href : chemin de la page.
// label : texte affiché à l'utilisateur.
const links = [
  { href: "/", label: "Accueil" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/abonnement", label: "Abonnement" },
  { href: "/contact", label: "Contact" },
];


// =====================================
// Composant Footer
// =====================================

// Ce composant représente le pied de page (Footer)
// qui sera affiché sur toutes les pages du site.
export default function Footer() {

  return (

    // Élément HTML <footer>.
    // bg-gray-900 : couleur de fond gris très foncé.
    // text-gray-200 : couleur du texte gris clair.
    // mt-16 : marge supérieure de 4rem (64px).
    <footer className="bg-gray-900 text-gray-200 mt-16">

      {/* 
        Conteneur principal.
        
        max-w-6xl : largeur maximale.
        mx-auto : centre horizontalement.
        px-4 : padding horizontal.
        py-8 : padding vertical.
        
        flex : active Flexbox.
        flex-col : disposition verticale sur mobile.
        md:flex-row : disposition horizontale à partir des écrans moyens.
        
        items-center : centre les éléments verticalement.
        justify-between : espace les éléments.
        gap-4 : espace entre les éléments.
      */}
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* 
          Texte des droits d'auteur.
          
          text-sm : petite taille de texte.
        */}
        <p className="text-sm">
          VOTRE-NOM-PRÉNOM - TechNews © 2026
        </p>


        {/* ==========================
            Liste des liens
        ========================== */}

        {/* 
          Liste non ordonnée.
          
          flex : les éléments sont alignés horizontalement.
          gap-4 : espace entre les liens.
          text-sm : petite taille du texte.
        */}
        <ul className="flex gap-4 text-sm">

          {/* 
            map() parcourt le tableau links.

            Pour chaque objet :
            - création d'un élément <li>
            - affichage d'un lien Link
          */}
          {links.map((link) => (

            // key permet à React d'identifier chaque élément.
            <li key={link.href}>

              {/* 
                Composant Link.

                href : destination du lien.

                hover:text-secondary :
                change la couleur du texte au passage de la souris.
              */}
              <Link
                href={link.href}
                className="hover:text-secondary"
              >
                {/* Texte affiché */}
                {link.label}
              </Link>

            </li>

          ))}

        </ul>


        {/* ==========================
            Bouton Contact
        ========================== */}

        {/* 
          Ce lien est stylisé comme un bouton.

          bg-secondary : couleur de fond.
          text-gray-900 : texte foncé.
          font-semibold : texte semi-gras.
          px-4 : padding horizontal.
          py-2 : padding vertical.
          rounded-md : coins arrondis.
          hover:opacity-90 : légère transparence au survol.
          transition : animation fluide.
        */}
        <Link
          href="/contact"
          className="bg-secondary text-gray-900 font-semibold px-4 py-2 rounded-md hover:opacity-90 transition"
        >
          Contactez-nous
        </Link>

      </div>

    </footer>
  );
}