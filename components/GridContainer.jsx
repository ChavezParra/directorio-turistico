export default function GridContainer({ children }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 p-4 bg-[var(--color-plata)]/20 rounded-xl">
      {children}
    </div>
  );
}
