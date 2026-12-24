/** A section heading with an optional line under it. No small label above: the heading does the work. */
export function SectionHead({
  title,
  intro,
  id,
  center = false,
  className = "",
}: {
  title: React.ReactNode;
  intro?: string;
  id?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      <h2 id={id} className={`h-section max-w-[13em] ${center ? "mx-auto" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`lead mt-5 max-w-[560px] ${center ? "mx-auto" : ""}`}>{intro}</p>}
    </div>
  );
}
