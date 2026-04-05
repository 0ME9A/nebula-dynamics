import type { TImg, TLink } from "../ts";
import type { ReactNode } from "react";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import MovingKeywords from "~/src/components/MovingKeywords";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

type TProps = {
  highlight: {
    text: string;
    link: TLink;
  };
  title: string;
  desc: string;
  children?: ReactNode;
  img?: TImg;
  keywords?: string[];
  className?: string;
};

export default function GetInvolved({
  highlight,
  title,
  desc,
  children,
  img,
  keywords,
  className,
}: TProps) {
  return (
    <section aria-labelledby="get-involved-title" className="pt-16">
      <div className="bg-primary-dark relative">
        <LazyImage
          src="/images/nebula/gallery-2.png"
          alt="Advanced space technology and orbital systems."
          className="absolute inset-0 size-full object-cover opacity-25! blur-[2px]"
        />

        <Container className="relative z-10">
          <div className="relative -mt-32">
            <div className="p-8 md:p-16 flex flex-col md:flex-row gap-8 md:gap-16 bg-accent/90 relative z-10">
              <h2
                id="get-involved-title"
                className="text-2xl sm:text-3xl md:text-4xl font-title font-bold"
              >
                {highlight.text}
              </h2>
              <ButtonLink to={highlight.link.href} className="shrink-0">
                {highlight.link.label}
              </ButtonLink>
            </div>
            <LazyImage
              src={img?.src || "/images/nebula/about.png"}
              alt={img?.alt || "Nebula Dynamics Mission Control and research facility"}
              className="absolute top-0 size-full object-cover -z-10"
            />
          </div>
        </Container>

        <Container className={`space-y-8! relative z-10 ${className || ""}`}>
          <SectionHeader
            title={{
              content: title,
              className: "text-white",
            }}
            desc={{
              content: <p className="text-light max-w-2xl">{desc}</p>,
            }}
            align="l"
            className="mx-0!"
          />
          {children && children}
        </Container>
      </div>

      <MovingKeywords customKeywords={keywords || undefined} />
    </section>
  );
}
