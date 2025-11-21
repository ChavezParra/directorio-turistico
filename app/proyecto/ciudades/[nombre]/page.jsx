import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default async function CiudadDinamicaPage({ params }) {
  // ⬅️ AQUÍ ESTÁ LA SOLUCIÓN: AWAIT a los params
  const resolvedParams = await params;
  const ciudad = resolvedParams.nombre;

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <Card className="border border-[var(--color-plata)] shadow-md bg-white">
        <CardContent className="p-6">

          <h1 className="text-3xl font-bold text-[var(--color-marino)] capitalize">
            Ciudad dinámica: {ciudad}
          </h1>

          <p className="mt-4 text-[var(--color-indigooscuro)]">
            Esta es una página dinámica generada con Next.js.
            El nombre proviene directamente del parámetro en la URL.
          </p>

        </CardContent>
      </Card>

      <Link
        href="/proyecto/ciudades"
        className="mt-6 inline-block text-[var(--color-azulrey)] hover:text-[var(--color-marino)] underline font-medium"
      >
        ← Volver a ciudades
      </Link>
    </main>
  );
}
