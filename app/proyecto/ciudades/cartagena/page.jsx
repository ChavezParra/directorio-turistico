import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";

export default function CartagenaPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto">

      <div
        className="rounded-2xl p-6 shadow-md text-[var(--color-marino)]"
        style={{
          backgroundColor: "#C2188C33"
        }}
      >
        <h1 className="text-3xl font-bold text-[var(--color-fucsia)]">Cartagena</h1>

        <p className="mt-2">
          <strong>Población:</strong> 1.07 millones de habitantes.
        </p>

        <div className="mt-4 rounded-xl overflow-hidden shadow-md">
          <ImageWrapper src="/cartagena.jpg" alt="Cartagena" />
        </div>

        <p className="mt-4">
          Cartagena es una joya del Caribe, llena de historia y color.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-fucsia)] mt-6">
          Atractivos turísticos
        </h2>

        <ul className="list-disc ml-6 mt-2">
          <li>Ciudad amurallada</li>
          <li>Castillo San Felipe</li>
        </ul>

        <Link href="/proyecto/ciudades" className="mt-6 inline-block underline text-[var(--color-fucsia)]">
          ← Volver a ciudades
        </Link>
      </div>

    </main>
  );
}
