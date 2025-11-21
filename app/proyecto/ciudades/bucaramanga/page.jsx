import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";

export default function BucaramangaPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto">

      <div
        className="rounded-2xl p-6 shadow-md text-[var(--color-marino)]"
        style={{
          backgroundColor: "#7A1FFF33"
        }}
      >
        <h1 className="text-3xl font-bold text-[var(--color-purpura)]">Bucaramanga</h1>

        <p className="mt-2">
          <strong>Población:</strong> 623,881 mil habitantes.
        </p>

        <div className="mt-4 rounded-xl overflow-hidden shadow-md">
          <ImageWrapper src="/bucaramanga.jpg" alt="Bucaramanga" />
        </div>

        <p className="mt-4">
          Bucaramanga es conocida como la “Ciudad Bonita”.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-purpura)] mt-6">
          Atractivos turísticos
        </h2>

        <ul className="list-disc ml-6 mt-2">
          <li>Cañón del Chicamocha</li>
          <li>Parque del Agua</li>
        </ul>

        <Link href="/proyecto/ciudades" className="mt-6 inline-block underline text-[var(--color-purpura)]">
          ← Volver a ciudades
        </Link>
      </div>

    </main>
  );
}
