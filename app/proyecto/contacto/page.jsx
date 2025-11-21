import SectionTitle from "@/components/SectionTitle";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ContactoPage() {
  return (
    <main className="p-8 max-w-xl mx-auto">

      {/* Tarjeta estilizada */}
      <div
        className="rounded-2xl p-8 shadow-md mb-8"
        style={{ backgroundColor: "#7A1FFF33" }} // púrpura pastel fuerte y visible
      >
        <SectionTitle>Contacto</SectionTitle>

        <p className="mb-6 text-[var(--color-marino)]">
          Si deseas ponerte en contacto, completa el siguiente formulario.
        </p>

        <form className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold text-[var(--color-marino)]">
              Nombre
            </label>
            <Input
              type="text"
              placeholder="Tu nombre"
              className="bg-white border border-[var(--color-grisMetal)] shadow-sm"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-[var(--color-marino)]">
              Correo electrónico
            </label>
            <Input
              type="email"
              placeholder="tuemail@correo.com"
              className="bg-white border border-[var(--color-grisMetal)] shadow-sm"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-[var(--color-marino)]">
              Mensaje
            </label>
            <Textarea
              placeholder="Escribe tu mensaje aquí..."
              className="bg-white border border-[var(--color-grisMetal)] shadow-sm"
            />
          </div>

          <Button
            type="submit"
            className="bg-[var(--color-azulrey)] hover:bg-[var(--color-marino)] text-white font-semibold"
          >
            Enviar
          </Button>
        </form>
      </div>

      {/* Botón volver */}
      <div className="text-center">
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
