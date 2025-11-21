import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";

export default function CaliPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto">

      <div
        className="rounded-2xl p-6 shadow-md text-[var(--color-marino)]"
        style={{
          backgroundColor: "#2D20A826"  // INDIGO pastel suave
        }}
      >
        <h1 className="text-3xl font-bold text-[var(--color-indigooscuro)]">Cali</h1>

        <p className="mt-2">
          <strong>Población:</strong> 2.4 millones de habitantes.
        </p>

        <div className="mt-4 rounded-xl overflow-hidden shadow-md">
          <ImageWrapper src="/cali.png" alt="Cali" />
        </div>

        <p className="mt-4">
          Cali es la capital mundial de la salsa, con un ambiente vibrante y tropical.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-indigooscuro)] mt-6">
          Atractivos turísticos
        </h2>

        <ul className="list-disc ml-6 mt-2">
          <li>Cerro de las Tres Cruces</li>
          <li>Zoológico de Cali</li>
        </ul>

        <Link
          href="/proyecto/ciudades"
          className="mt-6 inline-block underline text-[var(--color-indigooscuro)] font-semibold"
        >
          ← Volver a ciudades
        </Link>
      </div>

    </main>
  );
}
