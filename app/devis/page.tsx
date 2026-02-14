"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  service: z.string().min(1, "Veuillez choisir un service"),
  message: z.string().min(10, "Message trop court"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    console.log("Form data:", data);

    // 👉 ici tu brancheras ton backend / email plus tard
    await fetch("/api/devis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    reset();
  };

  return (
    <section className="relative px-6 py-20">
      {/* Image de fond */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/karishea-couch-1845270_1280.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Contenu */}
      <div className="relative mx-auto max-w-3xl">
        <h2 className="mb-6 text-3xl md:text-4xl font-bold text-white text-center">
          Demandez un devis gratuit
        </h2>

        <p className="mb-12 text-gray-200 text-center">
          Réponse rapide sous 24h. Simple, gratuit et sans engagement.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 bg-white/90 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-xl border border-white/40 transition-all"
        >
          {isSubmitSuccessful && (
            <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-5 md:p-6 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="flex items-start gap-4">
                {/* Icône */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-500 text-white text-lg font-bold">
                  ✓
                </div>

                {/* Texte */}
                <div className="flex flex-col">
                  <h3 className="text-green-800 font-semibold text-base md:text-lg">
                    Demande envoyée avec succès
                  </h3>

                  <p className="mt-1 text-green-700 text-sm md:text-base leading-relaxed">
                    Merci pour votre demande. Nous vous répondrons sous
                    <span className="font-semibold"> 24h</span>. Un email de
                    confirmation vient de vous être envoyé.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Ligne Nom + Service */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Nom */}
            <div className="flex flex-col">
              <label className="mb-2 text-gray-700 font-medium">Nom*</label>
              <Input
                type="text"
                placeholder="Votre nom"
                {...register("name")}
                className="h-11 transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300"
              />
              {errors.name && (
                <span className="mt-1 text-sm text-red-500">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Service */}
            <div className="flex flex-col">
              <label className="mb-2 text-gray-700 font-medium">
                Type de service*
              </label>

              <div className="relative">
                <select
                  {...register("service")}
                  className="h-11 w-full appearance-none rounded-md border border-gray-300 bg-white px-3 text-gray-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 cursor-pointer"
                >
                  <option value="">Choisir un service</option>
                  <option value="montage">Montage de meubles</option>
                  <option value="parquet">Parquet / carrelage</option>
                  <option value="peinture">Peinture intérieure</option>
                  <option value="decoration">Décoration</option>
                  <option value="travaux">Petits travaux</option>
                  <option value="autre">Autre</option>
                </select>

                {/* flèche custom */}
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  ▼
                </span>
              </div>

              {errors.service && (
                <span className="mt-1 text-sm text-red-500">
                  {errors.service.message}
                </span>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="mb-2 text-gray-700 font-medium">Email*</label>
            <Input
              type="email"
              placeholder="exemple@email.com"
              {...register("email")}
              className="h-11 transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300"
            />
            {errors.email && (
              <span className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Téléphone */}
          <div className="flex flex-col">
            <label className="mb-2 text-gray-700 font-medium">Téléphone</label>
            <Input
              type="tel"
              placeholder="06 12 34 56 78"
              {...register("phone")}
              className="h-11 transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col">
            <label className="mb-2 text-gray-700 font-medium">Message*</label>
            <Textarea
              placeholder="Décrivez votre projet en quelques mots..."
              {...register("message")}
              className="transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 resize-none h-32"
            />
            {errors.message && (
              <span className="mt-1 text-sm text-red-500">
                {errors.message.message}
              </span>
            )}
          </div>

          {/* Bouton CTA */}
          <div className="flex justify-center pt-4">
            <Button
              type="submit"
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-10 py-3 rounded-full transition-all hover:scale-105 shadow-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Envoi..." : "Envoyer la demande"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
