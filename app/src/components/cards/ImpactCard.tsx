import type { TImpactStats } from "~/src/ts";

type TProps = {
  data: TImpactStats;
  className?: string;
};

export default function ImpactCard({ data, className }: TProps) {
  return (
    <article
      className={`p-8 bs space-y-4 bg-light flex flex-col relative ${className}`}
      aria-label={data.label}
    >
      <span
        className="text-5xl inline-block mx-auto absolute bottom-0 right-0 origin-bottom-right scale-500 opacity-3 text-light"
        aria-hidden="true"
        role="presentation"
      >
        {data.icon}
      </span>

      <p className="text-5xl font-title">
        {data.wrapper.l && <span>{data.wrapper.l}</span>}
        <strong className="font-bold text-light" aria-label={data.label}>
          <data value={data.value}>{data.value}</data>
        </strong>
        {data.wrapper.r && (
          <span className="text-accent">{data.wrapper.r}</span>
        )}
      </p>

      <hr
        aria-hidden="true"
        className="border-black/10 w-full h-16 sm:h-32 border-0 border-b"
      />

      <h3 className="font-title text-accent text-xl">{data.label}</h3>
      <p className="leading-relaxed text-sm">{data.desc}</p>
    </article>
  );
}
