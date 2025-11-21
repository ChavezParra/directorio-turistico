// components/SectionTitle.jsx
export default function SectionTitle({ children }) {
  return (
    <h2 className="text-2xl font-bold text-[var(--color-marino)] border-l-4 pl-2 border-[var(--color-cian)] my-4">
      {children}
    </h2>
  );
}
