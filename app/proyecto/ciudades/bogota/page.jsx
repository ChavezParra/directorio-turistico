import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";

export default function BogotaPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto">

      <div
        className="rounded-2xl p-6 shadow-md"
        style={{
          backgroundColor: "#0047FF2E" // Azul rey pastel visible
        }}
      >
        <h1 className="text-3xl font-bold text-[var(--color-azulrey)]">Bogotá</h1>

        <p className="text-[var(--color-marino)] mt-2">
          <strong>Población:</strong> 11.796.00 millones de habitantes.
        </p>

        <div className="mt-4 rounded-xl overflow-hidden shadow-md">
          <ImageWrapper src="/bogota.jpg" alt="Bogotá" />
        </div>

        <p className="mt-4 text-[var(--color-marino)]">
          Bogotá es la capital de Colombia, llena de cultura, historia y diversidad.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-azulrey)] mt-6">
          Atractivos turísticos
        </h2>

        <ul className="list-disc ml-6 mt-2 text-[var(--color-marino)]">
          <li>Cerro de Monserrate</li>
          <li>Museo del Oro</li>
        </ul>

        <Link
          className="mt-6 inline-block text-[var(--color-azulrey)] underline"
          href="/proyecto/ciudades"
        >
          ← Volver a ciudades
        </Link>
      </div>

    </main>
  );
}
