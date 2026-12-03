/**
 * A small version of the home page dial for treatment pages: the full scale
 * from ice bath to sauna, with the range this treatment runs at picked out.
 */
const SCALE = 96;
const ticks = [3, 37, 90];

export function TempScale({ from, to, label }: { from: number; to: number; label: string }) {
  const a = (from / SCALE) * 100;
  const b = (to / SCALE) * 100;
  return (
    <figure aria-label={label} className="max-w-xl">
      <div className="relative h-3 rounded-full" style={{ background: "linear-gradient(to left, var(--thermal))" }}>
        <span className="absolute inset-y-0 left-0 rounded-l-full bg-mist/85" style={{ width: `${a}%` }} />
        <span className="absolute inset-y-0 right-0 rounded-r-full bg-mist/85" style={{ width: `${100 - b}%` }} />
        <span className="absolute -inset-y-1 border-x-2 border-fjord" style={{ left: `${a}%`, width: `${b - a}%` }} />
      </div>
      <div className="relative mt-2 h-5 text-sm text-slate tabular-nums" aria-hidden="true">
        {ticks.map((t) => (
          <span key={t} className="absolute -translate-x-1/2" style={{ left: `${(t / SCALE) * 100}%` }}>
            {t}°
          </span>
        ))}
      </div>
    </figure>
  );
}
