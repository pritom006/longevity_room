/** A section heading, with an optional spaced-capital label above it and a line under it. */
export function SectionHead({
  title,
  eyebrow,
  intro,
  id,
  center = false,
  className = "",
}: {
  title: React.ReactNode;
  eyebrow?: string;
  intro?: string;
  id?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
      <h2 id={id} className={`h-section max-w-[13em] ${center ? "mx-auto" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`lead mt-5 max-w-[560px] ${center ? "mx-auto" : ""}`}>{intro}</p>}
    </div>
  );
}
