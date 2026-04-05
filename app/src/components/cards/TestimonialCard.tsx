import type { TTestimonial } from "~/src/ts";
import LazyImage from "../Extended/LazyImage";

type TProps = {
  data: TTestimonial;
  className?: string;
};

export default function TestimonialCard({ data, className }: TProps) {
  return (
    <figure
      className={`p-4 sm:h-full flex flex-col justify-between bs bg-dark! ${className || ""}`}
      style={{ backgroundColor: data.color }}
    >
      <blockquote className="text-base">{data.message}</blockquote>

      <div className="flex gap-4 items-center mt-8">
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
