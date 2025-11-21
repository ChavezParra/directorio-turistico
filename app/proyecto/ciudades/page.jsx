import CityCard from "@/components/CityCard";
import GridContainer from "@/components/GridContainer";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";

export default function CiudadesPage() {
  const cities = [
    {
      name: "Medellín",
      image: "/medellin.jpg",
      href: "/proyecto/ciudades/medellin",
    },
    {
      name: "Bogotá",
      image: "/bogota.jpg",
      href: "/proyecto/ciudades/bogota",
    },
    {
      name: "Cali",
      image: "/cali.png",
      href: "/proyecto/ciudades/cali",
    },
    {
      name: "Cartagena",
      image: "/cartagena.jpg",
      href: "/proyecto/ciudades/cartagena",
    },
    {
      name: "Bucaramanga",
      image: "/bucaramanga.jpg",
      href: "/proyecto/ciudades/bucaramanga",
    },
    {
      name: "Pereira",
      image: "/pereira.jpg",
      href: "/proyecto/ciudades/pereira",
    },
  ];

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <PageHeader
        title="Ciudades de Colombia"
        subtitle="Selecciona una ciudad para ver información turística"
      />

      <GridContainer>
        {cities.map((city) => (
          <CityCard
            key={city.name}
            name={city.name}
            image={city.image}
            href={city.href}
          />
        ))}
      </GridContainer>

      {/* Botón para regresar */}
      <div className="mt-10">
        <Link
          href="/proyecto"
          className="inline-block px-5 py-3 rounded-lg bg-[var(--color-azulrey)] text-white font-semibold shadow-md hover:bg-[var(--color-marino)] transition"
        >
          ← Volver al proyecto
        </Link>
      </div>
    </main>
  );
}
