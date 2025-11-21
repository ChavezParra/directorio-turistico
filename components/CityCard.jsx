import Link from "next/link";
import Image from "next/image";

export default function CityCard({ name, image, href }) {
  // Mapeo de colores por ciudad usando tus variables
  const styles = {
    Medellín: "border-[var(--color-esmeralda)] hover:shadow-[0_0_15px_var(--color-esmeralda)]",
    Bogotá: "border-[var(--color-azulrey)] hover:shadow-[0_0_15px_var(--color-azulrey)]",
    Cali: "border-[var(--color-cian)] hover:shadow-[0_0_15px_var(--color-cian)]",
    Cartagena: "border-[var(--color-fucsia)] hover:shadow-[0_0_15px_var(--color-fucsia)]",
    Bucaramanga: "border-[var(--color-purpura)] hover:shadow-[0_0_15px_var(--color-purpura)]",
    Pereira: "border-[var(--color-grisMetal)] hover:shadow-[0_0_15px_var(--color-grisMetal)]",
  };

  const cityStyle = styles[name] || "border-[var(--color-plata)]";

  return (
    <Link href={href}>
      <div
        className={`rounded-xl overflow-hidden border bg-white shadow-md transition hover:shadow-xl cursor-pointer ${cityStyle}`}
      >
        <Image
          src={image}
          alt={name}
          width={400}
          height={260}
          className="w-full h-40 object-cover"
        />

        <div className="p-4">
          <h3 className="text-xl font-semibold text-[var(--color-marino)]">{name}</h3>
        </div>
      </div>
    </Link>
  );
}
