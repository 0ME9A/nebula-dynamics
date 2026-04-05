import type { ReactNode } from "react";
import type { TImg } from "~/src/ts";
import LazyImage from "../Extended/LazyImage";

type TProps = {
  data: {
    title: string;
    desc?: string;
    img: TImg;
  };
  className?: string;
  children?: ReactNode;
};

export default function ImageCard({ data, className, children }: TProps) {
  return (
    <article className={`flex gap-4 bg-accent-dark p-4 ${className || ""}`}>
      <figure className="max-w-[150px] aspect-square shrink-0">
        <LazyImage
          src={data.img.src}
          alt={data.img.alt}
          className="size-full object-cover"
        />
        <figcaption className="sr-only">{data.title} illustration</figcaption>
      </figure>

      <div className="flex flex-col justify-center">
        <h3 className="text-lg font-title font-semibold text-white">
          {data.title}
        </h3>
        {data.desc && (
          <p className="text-sm text-light max-w-md">{data.desc}</p>
        )}
        {children && children}
      </div>
    </article>
  );
}
