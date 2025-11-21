import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";

export default function MedellinPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto">

      <div
        className="rounded-2xl p-6 shadow-md text-[var(--color-marino)]"
        style={{
          backgroundColor: "#00C27A33"
        }}
      >
        <h1 className="text-3xl font-bold text-[var(--color-esmeralda)]">Medellín</h1>

        <p className="mt-2">
          <strong>Población:</strong> 2.63 millones de habitantes.
        </p>

        <div className="mt-4 rounded-xl overflow-hidden shadow-md">
          <ImageWrapper src="/medellin.jpg" alt="Medellín" />
        </div>

        <p className="mt-4">
          Medellín es la ciudad de la eterna primavera, moderna e innovadora.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-esmeralda)] mt-6">
          Atractivos turísticos
        </h2>

        <ul className="list-disc ml-6 mt-2">
          <li>Parque Arví</li>
          <li>Plaza Botero</li>
        </ul>

        <Link href="/proyecto/ciudades" className="mt-6 inline-block underline text-[var(--color-esmeralda)]">
          ← Volver a ciudades
        </Link>
      </div>

    </main>
  );
}
