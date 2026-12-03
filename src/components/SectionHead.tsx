/** Small capital label with a second-level heading under it. */
export function SectionHead({
  label,
  title,
  id,
  onCream = false,
  className = "",
}: {
  label: string;
  title: React.ReactNode;
  id?: string;
  onCream?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className={`t-label ${onCream ? "!text-forest/75" : ""}`}>{label}</p>
      <h2 id={id} className={`t-h2 mt-4 ${onCream ? "!text-forest" : ""}`}>
        {title}
      </h2>
    </div>
  );
}
