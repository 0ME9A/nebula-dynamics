import type { TEventMeta } from "~/src/ts";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { MdLocationOn } from "react-icons/md";
import { IoTime } from "react-icons/io5";
import LazyImage from "../Extended/LazyImage";

type TProps = {
  data: TEventMeta;
  className?: string;
  children?: ReactNode;
};

export default function EventCard({ data, className, children }: TProps) {
  return (
    <Link to={`/updates/${data.slug}`} className="block h-full group">
      <article
        tabIndex={0}
        aria-label={`Event: ${data.title}`}
        className={`p-4 bg-white relative h-full bs ${className || ""}`}
      >
        <span className="absolute right-6 top-6 bg-accent px-2 capitalize text-white text-sm z-10 shadow-sm">
          {data.status}
        </span>
        <figure className="aspect-video overflow-hidden">
          <LazyImage
            src={data.img.src}
            alt={data.img.alt}
            className="aspect-video object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <figcaption className="sr-only">{data.title}</figcaption>
        </figure>
        <div className="space-y-2 mt-4">
          <div className="text-xs font-medium text-gray-500 flex items-center gap-4">
            <p className="flex items-center gap-1">
              <MdLocationOn className="shrink-0 text-accent" />
              {data.location}
            </p>
            <p className="flex items-center gap-1">
              <IoTime className="shrink-0 text-accent" />
              {data.date}
            </p>
          </div>
          <h3 className="font-title font-bold text-dark group-hover:text-primary transition-colors">
            {data.title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">{data.desc}</p>
          {children && children}
        </div>
      </article>
    </Link>
  );
}
