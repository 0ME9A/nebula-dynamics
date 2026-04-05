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

export default function BigBlogCard({ data, linkLabel, className }: TProps) {
  return (
    <article
      className={`p-4 group grid grid-cols-12   gap-8 bs ${className || ""}`}
    >
      <figure className="overflow-hidden w-full aspect-video sm:h-full sm:max-w-[400px] relative col-span-full sm:col-span-4 bg-accent-dark">
        <LazyImage
          src={data.img.src}
          alt={data.img.alt}
          className="object-cover transition-transform duration-500 group-hover:scale-110 absolute size-full"
        />
        <figcaption className="sr-only">{data.title}</figcaption>
      </figure>

      <div className="col-span-full sm:col-span-8">
        <div className="space-y-3">
          <h3 className="text-lg font-title font-semibold text-accent">
            {data.title}
          </h3>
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

          <p className="line-clamp-3 text-sm max-w-xl opacity-75">
            {data.excerpt}
          </p>
        </div>

        <ButtonLink to={`/updates/${data.slug}`} className="mt-4">
          {linkLabel || "Learn More"}
        </ButtonLink>
      </div>
    </article>
  );
}
