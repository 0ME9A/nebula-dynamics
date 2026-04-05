import type { TTestimonial } from "~/src/ts";
import LazyImage from "../Extended/LazyImage";

type TProps = {
  data: TTestimonial;
  className?: string;
};

export default function BigTestimonialCard({ data, className }: TProps) {
  return (
    <figure
      className={`p-4 md:p-8 bs flex flex-col justify-between gap-24 bg-accent ${className}`}
      style={{ backgroundColor: data.color }}
    >
      <blockquote className="text-2xl sm:text-3xl md:text-4xl text-white italic font-title">
        {data.message}
      </blockquote>

      <div className="flex gap-4 items-center">
        <LazyImage
          src={data.img.src}
          alt={`Portrait of ${data.name}`}
          className="size-14 object-cover"
        />
        <figcaption>
          <p className="font-medium">{data.name}</p>
          <p className="text-xs opacity-75">{data.role}</p>
        </figcaption>
      </div>
    </figure>
  );
}
