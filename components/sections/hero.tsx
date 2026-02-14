import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center px-6 overflow-hidden">
      {/* Image de fond avec overlay + gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/pexels-furniture-1840463_1280.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black/60" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 mx-auto max-w-5xl text-center text-white animate-fade-in px-4 sm:px-6">
        {/* Titre */}
        <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-5xl">
          Montage & installation de meubles <br />
          <span className="text-blue-400">rapide, soigné et sans stress</span>
        </h1>

        {/* Paragraphe */}
        <p className="mb-8 text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
          À domicile, à Paris et en région parisienne, nous intervenons pour le
          montage de meubles, la pose de parquet, la peinture et la décoration
          intérieure. <br />
          Votre espace est prêt à profiter dès notre départ.
        </p>

        {/* Boutons */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link href="/devis">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white transform transition-transform duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 shadow-md"
            >
              Demander un devis
            </Button>
          </Link>

          <Link href="/services">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/20 hover:scale-105 transition-transform duration-300 shadow-sm"
            >
              Voir les services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
