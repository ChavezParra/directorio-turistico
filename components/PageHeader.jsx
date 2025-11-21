export default function PageHeader({ title, subtitle }) {
  return (
    <header className="mb-6">
     <h1 className="text-4xl font-bold text-[var(--color-marino)]">
  {title}
</h1>

<p className="text-lg text-[var(--color-indigooscuro)] mt-2">
  {subtitle}
</p>

    </header>
  );
}
