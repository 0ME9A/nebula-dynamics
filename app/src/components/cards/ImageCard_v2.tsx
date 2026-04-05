import type { ReactNode } from "react";
import type { TImg } from "~/src/ts";
import LazyImage from "../Extended/LazyImage";

type TProps = {
  data: {
    id: string;
    title: string;
    desc?: string;
    img?: TImg;
  };
  children?: ReactNode;
  className?: string;
};

export default function ImageCard_v2({ data, children, className }: TProps) {
  return (
    <article className={`group bg-light p-4 ${className || ""}`}>
      {data.img && (
        <figure className="aspect-video overflow-hidden">
          <LazyImage
            src={data.img.src}
            alt={data.img.alt}
            className="size-full object-cover duration-300 group-hover:scale-110"
          />
          <figcaption className="sr-only">{data.title}</figcaption>
        </figure>
      )}

      <div className="space-y-2 mt-4">
        <h3 className="text-lg font-semibold font-title text-accent">
          {data.title}
        </h3>
        {data.desc && <p className="text-sm text-accent-dark">{data.desc}</p>}
        {children && children}
      </div>
    </article>
  );
}
