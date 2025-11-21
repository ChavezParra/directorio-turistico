export default function StudentCard({ name, program, image, bio }) {
  return (
    <div className="flex items-center gap-4 p-6 rounded-xl border bg-white shadow-md hover:border-[var(--color-esmeralda)] transition">
      
      <img
        src={image}
        alt={name}
        className="w-20 h-20 rounded-full object-cover border"
      />

      <div>
        <h2 className="text-2xl font-semibold text-[var(--color-marino)]">{name}</h2>
        <p className="text-sm text-[var(--color-indigooscuro)]">{program}</p>
        <p className="mt-2 text-[var(--color-marino)]">{bio}</p>
      </div>
    </div>
  );
}
