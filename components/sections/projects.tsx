"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "Montage de meuble design",
    description:
      "Assemblage précis et rapide d’un meuble sur-mesure, finition parfaite.",
    image: "/images/project/lequangutc89-bedroom-6577523_1280.jpg",
  },
  {
    title: "Pose de parquet",
    description:
      "Installation soignée d’un parquet en chêne massif pour un rendu élégant.",
    image: "/images/project/poseparquet.jpg",
  },
  {
    title: "Peinture intérieure",
    description:
      "Murs et plafonds repeints avec soin pour un intérieur lumineux et moderne.",
    image: "/images/project/keresi72-wall-416060_1920.jpg",
  },
  {
    title: "Décoration salon",
    description:
      "Optimisation de l’espace et choix des couleurs pour un résultat harmonieux.",
    image: "/images/project/tianya1223-indoor-4148892_1920.jpg",
  },
];

export default function ProjectsCarousel() {
  const [current, setCurrent] = useState(0);
  const total = projects.length;

  const next = () => setCurrent((prev) => (prev + 1) % total);
  const prev = () => setCurrent((prev) => (prev - 1 + total) % total);

  return (
    <section className="px-6 py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="mb-6 text-5xl md:text-4xl font-bold text-gray-900">
          Nos projets réalisés
        </h2>
        <p className="mb-12 text-gray-600">
          Découvrez quelques-unes de nos interventions à domicile, alliant
          précision, rapidité et finition professionnelle. Inspirez-vous pour
          votre projet.
        </p>

        {/* Carousel */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <div className="relative w-full h-72 md:h-96">
              <Image
                src={projects[current].image}
                alt={projects[current].title}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-6 text-left text-white">
                <h3 className="text-xl font-bold">{projects[current].title}</h3>
                <p className="mt-2 text-sm md:text-base">
                  {projects[current].description}
                </p>
              </div>
            </div>
          </div>

          {/* Flèches */}
          <button
            onClick={prev}
            className="absolute top-1/2 left-0 -translate-y-1/2 p-3 rounded-full bg-white shadow hover:bg-gray-100 transition"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <button
            onClick={next}
            className="absolute top-1/2 right-0 -translate-y-1/2 p-3 rounded-full bg-white shadow hover:bg-gray-100 transition"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-6 space-x-2">
          {projects.map((_, idx) => (
            <span
              key={idx}
              className={`w-3 h-3 rounded-full transition-colors ${
                idx === current ? "bg-blue-500" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        {/* CTA implicite */}
        {/* <div className="mt-12">
          <Link href="/services">
            <button className="px-6 py-3 rounded-full bg-blue-500 text-white font-semibold shadow hover:bg-blue-600 transition">
              Voir tous les projets
            </button>
          </Link>
        </div> */}
      </div>
    </section>
  );
}
