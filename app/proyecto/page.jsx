import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/components/PageHeader";

export default function ProyectoPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto space-y-10">

      {/* HERO ESTILIZADO */}
      <div
        className="rounded-2xl p-10 shadow-md border"
        style={{ backgroundColor: "#19E0FF26" }} // Cian pastel suave
      >
        <h1 className="text-4xl font-bold text-[var(--color-marino)]">
          Directorio Turístico
        </h1>
        <p className="text-[var(--color-marino)] text-base mt-3 max-w-xl">
          Explora una selección de ciudades colombianas con información turística,
          diseño personalizado y colores temáticos únicos.
        </p>
      </div>

      {/* SEPARADOR DECORATIVO */}
      <div className="h-1 w-24 bg-[var(--color-azulrey)] rounded-full mx-auto"></div>

      {/* TARJETA PRINCIPAL */}
      <Card className="border border-[var(--color-plata)] shadow-sm rounded-2xl">
        <CardContent className="p-8 text-[var(--color-marino)] space-y-4">
          <h2 className="text-2xl font-semibold">
            Sobre el proyecto
          </h2>

          <p>
            Este directorio fue desarrollado para presentar información turística
            de manera visual..
          </p>

          <p>
            Cada ciudad cuenta con su propia página y una estructura clara que facilita la navegación y la experiencia visual.
          </p>
        </CardContent>
      </Card>

      {/* BOTONES PEQUEÑOS Y ELEGANTES */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">

        <Link
          href="/proyecto/ciudades"
          className="px-4 py-2 text-sm rounded-md bg-[var(--color-azulrey)]
                     text-white shadow hover:bg-[var(--color-marino)] transition text-center"
        >
          Ver ciudades
        </Link>

        <Link
          href="/proyecto/contacto"
          className="px-4 py-2 text-sm rounded-md bg-[var(--color-azulrey)]
                     text-white shadow hover:bg-[var(--color-marino)] transition text-center"
        >
          Contacto
        </Link>

        <Link
          href="/"
          className="px-4 py-2 text-sm rounded-md bg-[var(--color-azulrey)]
                     text-white shadow hover:bg-[var(--color-marino)] transition text-center"
        >
          Volver al perfil
        </Link>

      </div>
    </main>
  );
}
