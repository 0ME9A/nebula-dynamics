import type { TTestimonial } from "~/src/ts";
import LazyImage from "../Extended/LazyImage";

type TProps = {
  data: TTestimonial;
  className?: string;
};

export default function TestimonialCard({ data, className }: TProps) {
  return (
    <figure
      className={`p-4 sm:h-full flex flex-col justify-between bs bg-light ${className || ""}`}
      style={{ backgroundColor: data.color }}
    >
      <blockquote className="text-base text-primary">
        {data.message}
      </blockquote>

      <div className="flex gap-4 items-center mt-8">
        <LazyImage
          src={data.img.src}
          alt={`Portrait of ${data.name}`}
          className="size-14 object-cover"
        />
        <figcaption>
          <p className="text-black font-medium">{data.name}</p>
          <p className="text-xs">{data.role}</p>
        </figcaption>
      </div>
    </figure>
  );
}
