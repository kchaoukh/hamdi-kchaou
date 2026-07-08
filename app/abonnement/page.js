"use client"; // Indique que ce composant est un Client Component dans Next.js

// Import du hook useForm de react-hook-form pour gérer le formulaire
import { useForm } from "react-hook-form";

// Import du resolver permettant de connecter Yup à React Hook Form
import { yupResolver } from "@hookform/resolvers/yup";

// Import de la bibliothèque Yup pour la validation des données
import * as yup from "yup";

/*
|--------------------------------------------------------------------------
| Schéma de validation
|--------------------------------------------------------------------------
| Chaque champ du formulaire est défini avec ses règles de validation.
| React Hook Form utilisera ce schéma grâce au yupResolver.
*/
const schema = yup.object({
  // Champ Nom
  nom: yup
    .string() // Doit être une chaîne de caractères
    .required("Le nom est obligatoire"), // Champ obligatoire

  // Champ Email
  email: yup
    .string()
    .email("Email invalide") // Vérifie le format de l'email
    .required("L'email est obligatoire"),

  // Champ Mot de passe
  password: yup
    .string()
    .min(4, "Le mot de passe doit contenir au moins 4 caractères") // Longueur minimale
    .required("Le mot de passe est obligatoire"),

  // Champ Confirmation du mot de passe
  confirmPassword: yup
    .string()
    // Vérifie que la confirmation est identique au mot de passe
    .oneOf([yup.ref("password")], "Les mots de passe ne correspondent pas")
    .required("La confirmation est obligatoire"),

  // Case à cocher des conditions d'utilisation
  acceptTerms: yup
    .boolean()
    // L'utilisateur doit obligatoirement cocher la case
    .oneOf([true], "Vous devez accepter les conditions"),
});

export default function AbonnementPage() {
  /*
  |--------------------------------------------------------------------------
  | Initialisation de React Hook Form
  |--------------------------------------------------------------------------
  |
  | register : relie les champs HTML au formulaire.
  | handleSubmit : exécute la validation avant l'envoi.
  | reset : remet tous les champs à leur valeur initiale.
  | errors : contient les erreurs de validation.
  | isSubmitSuccessful : devient true après une soumission réussie.
  |
  */
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    // Utilisation du schéma Yup comme système de validation
    resolver: yupResolver(schema),
  });

  /*
  |--------------------------------------------------------------------------
  | Fonction appelée lorsque le formulaire est valide
  |--------------------------------------------------------------------------
  */
  const onSubmit = (data) => {
    // Affiche les données dans la console
    console.log("Abonnement :", data);

    // Réinitialise le formulaire
    reset();
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12">

      {/* Titre principal */}
      <h1 className="text-2xl font-itim text-primary mb-6 text-center">
        Abonnement à la newsletter
      </h1>

      {/*
      ------------------------------------------------------------------------
      Formulaire
      ------------------------------------------------------------------------
      handleSubmit vérifie d'abord toutes les règles de validation.
      Si tout est correct, la fonction onSubmit est exécutée.
      */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md rounded-lg p-6 flex flex-col gap-4"
      >

        {/* ===================== Champ Nom ===================== */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Nom
          </label>

          {/*
          register("nom")
          Enregistre automatiquement ce champ dans React Hook Form.
          */}
          <input
            {...register("nom")}
            className="w-full border rounded-md px-3 py-2"
          />

          {/* Affiche l'erreur si le champ est invalide */}
          {errors.nom && (
            <p className="text-red-500 text-sm mt-1">
              {errors.nom.message}
            </p>
          )}
        </div>

        {/* ===================== Champ Email ===================== */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Email
          </label>

          <input
            type="email"
            {...register("email")}
            className="w-full border rounded-md px-3 py-2"
          />

          {/* Message d'erreur */}
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* ===================== Mot de passe ===================== */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Mot de passe
          </label>

          <input
            type="password"
            {...register("password")}
            className="w-full border rounded-md px-3 py-2"
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* ===================== Confirmation ===================== */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Confirmation du mot de passe
          </label>

          <input
            type="password"
            {...register("confirmPassword")}
            className="w-full border rounded-md px-3 py-2"
          />

          {/* Si les deux mots de passe sont différents */}
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* ===================== Conditions ===================== */}
        <div className="flex items-center gap-2">

          {/* Checkbox liée au formulaire */}
          <input
            type="checkbox"
            id="terms"
            {...register("acceptTerms")}
          />

          {/* Le label est relié grâce à htmlFor */}
          <label htmlFor="terms" className="text-sm">
            J'accepte les conditions d'utilisation
          </label>
        </div>

        {/* Affichage de l'erreur */}
        {errors.acceptTerms && (
          <p className="text-red-500 text-sm">
            {errors.acceptTerms.message}
          </p>
        )}

        {/* ===================== Bouton ===================== */}
        <button
          type="submit"
          className="bg-secondary text-gray-900 font-semibold py-2 rounded-md hover:opacity-90 transition"
        >
          S'abonner
        </button>

        {/* ===================== Message de succès ===================== */}

        {/*
        isSubmitSuccessful devient true uniquement lorsque :
        - Tous les champs sont valides.
        - La fonction onSubmit s'est exécutée.
        */}
        {isSubmitSuccessful && (
          <p className="text-green-600 text-sm text-center">
            Abonnement envoyé avec succès !
          </p>
        )}
      </form>
    </div>
  );
}