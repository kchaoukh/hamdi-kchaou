"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup
    .string()
    .min(4, "Le nom doit contenir au moins 4 caractères")
    .required("Le nom est obligatoire"),
  email: yup
    .string()
    .email("Email invalide")
    .required("L'email est obligatoire"),
  telephone: yup
    .string()
    .matches(/^[0-9]{8}$/, "Le téléphone doit contenir exactement 8 chiffres")
    .required("Le téléphone est obligatoire"),
  message: yup
    .string()
    .max(30, "Le message ne doit pas dépasser 30 caractères")
    .required("Le message est obligatoire"),
});

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Contact :", data);
    reset();
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="text-2xl font-itim text-primary mb-6 text-center">
        Contactez-nous
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md rounded-lg p-6 flex flex-col gap-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Nom</label>
          <input
            {...register("name")}
            className="w-full border rounded-md px-3 py-2"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            {...register("email")}
            className="w-full border rounded-md px-3 py-2"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Téléphone</label>
          <input
            {...register("telephone")}
            className="w-full border rounded-md px-3 py-2"
          />
          {errors.telephone && (
            <p className="text-red-500 text-sm mt-1">
              {errors.telephone.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            {...register("message")}
            rows={3}
            className="w-full border rounded-md px-3 py-2"
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="bg-primary text-white font-semibold py-2 rounded-md hover:opacity-90 transition"
        >
          Envoyer
        </button>

        {isSubmitSuccessful && (
          <p className="text-green-600 text-sm text-center">
            Message envoyé avec succès !
          </p>
        )}
      </form>
    </div>
  );
}
