import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";

export default function PereiraPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto">

      <div
        className="rounded-2xl p-6 shadow-md text-[var(--color-marino)]"
        style={{
          backgroundColor: "#A8FF3E4D"  // Lima pastel visible (0.30)
        }}
      >
        <h1 className="text-3xl font-bold text-[var(--color-lima)]">Pereira</h1>

        <p className="mt-2">
          <strong>Población:</strong> 482,824 mil habitantes.
        </p>

        <div className="mt-4 rounded-xl overflow-hidden shadow-md">
          <ImageWrapper src="/pereira.jpg" alt="Pereira" />
        </div>

        <p className="mt-4">
          Pereira es parte del eje cafetero y combina naturaleza con modernidad.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-lima)] mt-6">
          Atractivos turísticos
        </h2>

        <ul className="list-disc ml-6 mt-2">
          <li>Zoológico Matecaña</li>
          <li>Parque Ukumarí</li>
        </ul>

        <Link
          href="/proyecto/ciudades"
          className="mt-6 inline-block underline text-[var(--color-lima)] font-semibold"
        >
          ← Volver a ciudades
        </Link>
      </div>

    </main>
  );
}
