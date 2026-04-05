import type { TBlogMeta } from "~/src/ts";
import { FaUserCircle } from "react-icons/fa";
import { IoTime } from "react-icons/io5";
import ButtonLink from "../Extended/ButtonLink";
import LazyImage from "../Extended/LazyImage";

type TProps = {
  data: TBlogMeta;
  linkLabel?: string;
  className?: string;
};

export default function BlogCard_v2({ data, linkLabel, className }: TProps) {
  return (
    <article
      className={`p-4 bg-light space-y-6 bs group ${
        className || ""
      }`}
    >
      <figure className="aspect-video overflow-hidden bg-primary/10">
        <LazyImage
          src={data.img.src}
          alt={data.img.alt}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <figcaption className="sr-only">{data.title}</figcaption>
      </figure>

      <div className="space-y-3">
        <div className="text-sm flex items-center gap-x-6 flex-wrap">
          <div className="flex items-center gap-2">
            <FaUserCircle aria-hidden="true" />
            <span>{data.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <IoTime aria-hidden="true" />
            <time dateTime={data.date}>{data.date}</time>
          </div>
        </div>

        <h3 className="text-lg font-title font-semibold text-accent">
          {data.title}
        </h3>

        <p className="line-clamp-3 text-sm">{data.excerpt}</p>
      </div>

      <ButtonLink to={`/updates/${data.slug}`} variant="outline" color="accent">
        {linkLabel || "Learn More"}
      </ButtonLink>
    </article>
  );
}
