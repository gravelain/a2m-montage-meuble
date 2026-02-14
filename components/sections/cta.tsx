import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="px-6 py-20 bg-gradient-to-r from-blue-600 to-blue-500">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white/10 backdrop-blur-md p-12 text-center shadow-lg">
        {/* Titre */}
        <h2 className="mb-4 text-3xl md:text-4xl font-extrabold text-white drop-shadow-md">
          Besoin d’un devis rapide ?
        </h2>

        {/* Sous-texte */}
        <p className="mb-8 text-lg md:text-xl text-blue-100/90 max-w-2xl mx-auto">
          Obtenez une réponse fiable et gratuite sous 24h. Profitez d’un service
          professionnel, rapide et sans stress.
        </p>

        {/* Bouton */}
        <Link href="/devis">
          <Button
            size="lg"
            className="bg-white text-blue-600 font-bold px-8 py-4 rounded-xl shadow-lg hover:scale-105 hover:bg-white/90 transition-all duration-300"
          >
            Demander un devis maintenant
          </Button>
        </Link>
      </div>
    </section>
  );
}
