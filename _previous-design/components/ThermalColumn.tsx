/**
 * The site's signature element: a temperature scale running from sauna heat
 * to ice-bath cold. Decorative but meaningful — the numbers are the real
 * operating temperatures from the treatment pages.
 */
const marks = [
  { t: 90, label: "Sauna", note: "80–90°C" },
  { t: 37, label: "You", note: "37°C" },
  { t: 3, label: "Ice bath", note: "3–6°C" },
];
const MAX = 96;
const pos = (t: number) => ((MAX - t) / MAX) * 100;

const gradient =
  "linear-gradient(var(--dir), #c8944b 0%, #e4bf85 18%, #ecd3a8 32%, #dbe7e9 56%, #7fa3aa 78%, #143a43 100%)";

export function ThermalColumn() {
  return (
    <figure aria-label="Temperature scale from sauna at 90 degrees to ice bath at 3 degrees" className="relative">
      {/* Desktop: vertical */}
      <div className="relative hidden h-[34rem] lg:block">
        <div
          className="thermal-fill absolute inset-y-0 right-0 w-28 rounded-full xl:w-32"
          style={{ background: gradient.replace("var(--dir)", "to bottom") }}
        />
        {marks.map((m, i) => (
          <div
            key={m.t}
            className="thermal-mark absolute right-0 flex w-full -translate-y-[1.1rem] items-start justify-end"
            style={{ top: `${pos(m.t)}%`, animationDelay: `${1.2 + i * 0.25}s` }}
          >
            <div className="text-right">
              <p className="font-serif text-4xl leading-none text-fjord">{m.t}°</p>
              <p className="mt-1 text-sm text-slate">
                {m.label}
                {m.label !== "You" && <span>, {m.note}</span>}
              </p>
            </div>
            <span className="mx-4 mt-[1.1rem] h-px w-12 bg-fjord/40" aria-hidden="true" />
            <span className="w-28 xl:w-32" aria-hidden="true" />
          </div>
        ))}
      </div>

      {/* Mobile and tablet: horizontal */}
      <div className="lg:hidden">
        <div className="relative h-5">
          <div className="thermal-fill absolute inset-0 rounded-full" style={{ background: gradient.replace("var(--dir)", "to right") }} />
        </div>
        <div className="relative mt-3 h-14">
          {marks.map((m, i) => (
            <div
              key={m.t}
              className={`thermal-mark absolute top-0 ${i === 0 ? "text-left" : i === marks.length - 1 ? "-translate-x-full text-right" : "-translate-x-1/2 text-center"}`}
              style={{ left: `${pos(m.t)}%`, animationDelay: `${1.2 + i * 0.25}s` }}
            >
              <p className="font-serif text-2xl leading-none text-fjord">{m.t}°</p>
              <p className="mt-1 whitespace-nowrap text-xs text-slate">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
