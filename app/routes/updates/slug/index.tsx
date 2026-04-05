import type { Route } from "./+types";
import { fullUpdates } from "~/src/data/blogsUpdates";
import { metadata as SEO } from "~/src/data/metadata";
import { Link, useLoaderData } from "react-router";
import {
  IoArrowBackOutline,
  IoCalendarOutline,
  IoPersonOutline,
} from "react-icons/io5";
import UpdateRenderer from "~/src/components/Extended/UpdateRenderer";
import LazyImage from "~/src/components/Extended/LazyImage";
import Container from "~/src/components/Container";

import UpdateNotFound from "~/src/components/Error/UpdateNotFound";

export function meta({ data }: { data: { update: any } | null }) {
  if (!data?.update) {
    return [{ title: "Intelligence Not Found – Nebula Dynamics" }];
  }
  return SEO.updateDetail(data.update);
}

export async function loader({ params }: { params: { slug: string } }) {
  const update = fullUpdates.find((u) => u.attributes.slug === params.slug);
  return { update: update || null };
}

export default function UpdateDetail() {
  const { update } = useLoaderData() as { update: any };

  if (!update) {
    return <UpdateNotFound />;
  }

  const { attributes } = update;

  return (
    <main className="pb-20 bg-[#050B15]">
      {/* Top Navigation / Breadcrumb */}
      <Container className="pt-10">
        <Link
          to="/updates"
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-accent hover:text-white transition-colors group"
        >
          <IoArrowBackOutline className="group-hover:-translate-x-1 transition-transform" />
          Back to Intelligence Logs
        </Link>
      </Container>

      <article>
        {/* Header Section */}
        <Container className="mb-10 py-12!">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter italic text-white mb-8 leading-none">
              {attributes.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8 text-xs font-black uppercase tracking-[0.3em] text-light/50">
              <div className="flex items-center gap-2">
                <IoPersonOutline className="text-accent" size={18} />
                <span>CO-SENDER: {attributes.author.data.attributes.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <IoCalendarOutline className="text-accent" size={18} />
                <span>
                  LOGGED: {new Date(attributes.publishedAt).toLocaleDateString(
                    "en-US",
                    {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    },
                  )}
                </span>
              </div>
            </div>
          </div>
        </Container>

        {/* Featured Image */}
        <div className="w-full">
          <Container>
            <figure className="relative h-[300px] md:h-[600px] w-full overflow-hidden border border-white/10 shadow-2xl shadow-cyan-500/10">
              <LazyImage
                src={attributes.featuredImage.data.attributes.url}
                alt={attributes.featuredImage.data.attributes.alternativeText}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#050B15]/50 to-transparent pointer-events-none" />
            </figure>
          </Container>
        </div>

        {/* Content Section */}
        <Container>
          <div className="max-w-4xl prose prose-invert prose-cyan mx-auto pt-16">
            <UpdateRenderer content={attributes.content} />

            {/* Share or Footer of article */}
            <hr className="my-16 border-white/5" />

            <div className="bg-white/5 p-12 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="space-y-4">
                <h3 className="font-black text-3xl uppercase tracking-tighter italic text-white">
                  Advance the Mission
                </h3>
                <p className="text-light/50 font-bold uppercase tracking-widest text-xs max-w-md">
                  Your strategic investment accelerates interstellar innovation 
                  and secures humanity's expansion beyond low Earth orbit.
                </p>
              </div>
              <Link
                to="/contact"
                className="bg-accent hover:bg-cyan-400 text-white px-10 py-5 font-black uppercase tracking-[0.2em] text-xs transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_50px_rgba(6,182,212,0.5)]"
              >
                Back the Mission
              </Link>
            </div>
          </div>
        </Container>
      </article>
    </main>
  );
}
