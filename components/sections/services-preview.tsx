import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    title: "Montage de meubles",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nous assemblons vos meubles rapidement et proprement.",
  },
  {
    title: "Carrelage & parquet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pose soignée de carrelage et parquet pour un rendu impeccable.",
  },
  {
    title: "Peinture intérieure",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donnez un coup de neuf à vos murs avec notre finition professionnelle.",
  },
  {
    title: "Décoration",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nous embellissons votre intérieur selon vos goûts et votre style.",
  },
  {
    title: "Petits travaux",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Réparations et ajustements rapides pour votre confort au quotidien.",
  },
];

export default function ServicesPreview() {
  return (
    <section className="px-6 py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
          Nos services
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="bg-white border border-gray-200 shadow-sm hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <CardContent className="p-6 text-center flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>

                <Link
                  href="/services"
                  className="mt-6 inline-block text-blue-600 font-medium hover:text-blue-500 hover:underline transition-colors"
                >
                  En savoir plus →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        {/* 
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-block px-6 py-3 text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 transition-colors font-semibold"
          >
            Voir tous les services
          </Link>
        </div> */}
      </div>
    </section>
  );
}
