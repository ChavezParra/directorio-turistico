import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="p-8 flex justify-center">

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl border border-[var(--color-plata)] overflow-hidden">

        {/* ENCABEZADO DECORATIVO */}
        <div className="h-3 w-full bg-gradient-to-r from-[var(--color-lima)] via-[var(--color-esmeralda)] to-[var(--color-cian)]"></div>

        <div className="p-6 grid grid-cols-[140px_1fr] gap-6">

          {/* FOTO */}
          <div className="flex justify-center">
            <Image
              src="/avatar.png"
              width={140}
              height={140}
              alt="Foto de perfil"
              className="rounded-xl border-4 border-[var(--color-esmeralda)] object-cover"
            />
          </div>

          {/* INFO */}
          <div className="space-y-2 text-[var(--color-marino)]">

            <h1 className="text-3xl font-extrabold tracking-wide text-[var(--color-marino)]">
              ESTHEFANY CHÁVEZ
            </h1>

            <p className="text-sm font-semibold text-[var(--color-indigooscuro)]">
              Tecnología / Desarrollo Software (SENA)
            </p>

            <p className="mt-3 leading-relaxed">
              Soy aprendiz del SENA y este es mi directorio turístico.
            </p>

            {/* DATOS TIPO ID */}
            <div className="mt-4 text-sm">
              <p><strong>ID:</strong> 1.013.377.287</p>
              <p><strong>Programa:</strong> Analsis y Desarrollo Web</p>
              <p><strong>Inicio:</strong> 2025</p>
            </div>

          </div>
        </div>

        {/* BARRA TIPO CÓDIGO / DECORACIÓN */}
        <div className="px-6 pb-4">
          <div className="h-10 w-full bg-gradient-to-r from-[var(--color-marino)] via-[var(--color-azulrey)] to-[var(--color-indigooscuro)] opacity-60 rounded-md"></div>
        </div>

        {/* BOTÓN */}
        <div className="px-6 pb-6">
          <Link
            href="/proyecto"
            className="px-4 py-2 text-sm rounded-md bg-[var(--color-azulrey)]
                     text-white shadow hover:bg-[var(--color-marino)] transition inline-block"
          >
            Ir al Proyecto
          </Link>
        </div>

      </div>
    </main>
  );
}
