"use client";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const reviews = [
  {
    name: "Thierry Gravelaine",
    role: "Paris 16e",
    avatar: "/images/profil-avis/thierry.jpg",
    text: "Service impeccable ! Montage rapide et précis, mon meuble est parfait. Je recommande vivement AMINA Montage.",
  },
  {
    name: "Julien Dupont",
    role: "Boulogne-Billancourt",
    avatar: "/images/profil-avis/Julien-Dupont-Treutlein-2-1024x1024.png",
    text: "Très professionnel et ponctuel. L’équipe a posé mon parquet sans aucun souci. Travail soigné et rapide.",
  },
  {
    name: "Clara Rousseau",
    role: "Versailles",
    avatar: "/images/profil-avis/photo-clara-rousseau-site.jpg",
    text: "Excellente prestation pour la décoration intérieure de mon salon. Fiable et attentif aux détails.",
  },
];

export default function Avis() {
  return (
    <section className="px-6 py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-3xl md:text-4xl font-bold text-gray-900">
          Ce que disent nos clients
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <Card
              key={review.name}
              className="bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Image
                  src={review.avatar}
                  alt={review.name}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-full mb-4 object-cover"
                />
                <p className="mb-4 text-gray-700 italic">
                  &quot;{review.text}&quot;
                </p>
                <h3 className="text-lg font-semibold text-gray-900">
                  {review.name}
                </h3>
                <span className="text-sm text-gray-500">{review.role}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
