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
    return [{ title: "Update Not Found – Hands of Faith Foundation" }];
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
    <main className="pb-20">
      {/* Top Navigation / Breadcrumb */}
      <Container>
        <Link
          to="/updates"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors group"
        >
          <IoArrowBackOutline className="group-hover:-translate-x-1 transition-transform" />
          Back to Updates
        </Link>
      </Container>

      <article>
        {/* Header Section */}
        <Container className="mb-10 py-0!">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-5xl font-title font-bold text-dark mb-6 leading-tight">
              {attributes.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <IoPersonOutline className="text-accent" size={18} />
                <span>{attributes.author.data.attributes.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <IoCalendarOutline className="text-accent" size={18} />
                <span>
                  {new Date(attributes.publishedAt).toLocaleDateString(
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
          <Container className="border-16">
            <figure className="relative h-[300px] md:h-[500px] w-full overflow-hidden shadow-2xl">
              <LazyImage
                src={attributes.featuredImage.data.attributes.url}
                alt={attributes.featuredImage.data.attributes.alternativeText}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
            </figure>
          </Container>
        </div>

        {/* Content Section */}
        <Container>
          <div className="max-w-4xl mx-auto">
            <UpdateRenderer content={attributes.content} />

            {/* Share or Footer of article */}
            <hr className="my-12 border-gray-100" />

            <div className="bg-light p-8 rounded-2xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-title font-bold text-xl mb-2">
                  Want to support our cause?
                </h3>
                <p className="text-gray-600 text-sm">
                  Your contribution helps us continue our mission of empowerment
                  and justice.
                </p>
              </div>
              <Link
                to="/donate"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-primary/30"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </Container>
      </article>
    </main>
  );
}
