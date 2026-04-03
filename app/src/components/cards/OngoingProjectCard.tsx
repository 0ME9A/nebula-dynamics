import type { TOngoingProjectsMeta } from "~/src/ts";
import type { ReactNode } from "react";
import { Link } from "react-router";
import LazyImage from "../Extended/LazyImage";

type TProps = {
  data: TOngoingProjectsMeta;
  className?: string;
  children?: ReactNode;
};

export default function OngoingProjectCard({
  data,
  className,
  children,
}: TProps) {
  return (
    <Link to={`/updates/${data.slug}`} className="block">
      <article
        className={`p-4 bs border-dark/20 bg-white flex gap-4 items-center ${className || ""}`}
      >
        <figure className="relative w-20 aspect-square overflow-hidden shrink-0">
          <LazyImage
            src={data.img.src}
            alt={data.img.alt}
            className="object-cover absolute size-full"
          />
          <figcaption className="sr-only">{data.title}</figcaption>
        </figure>
        <div className="space-y-2 col-span-9">
          <h3 className="font-semibold font-title text-sm">{data.title}</h3>
          <p className="line-clamp-1 text-sm">{data.desc}</p>
          {children && children}
        </div>
      </article>
    </Link>
  );
}
