import ButtonLink from "~/src/components/Extended/ButtonLink";
import MovingKeywords from "~/src/components/MovingKeywords";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div>
      <Container className="relative grid lg:grid-cols-2 gap-8 items-center">
        <SectionHeader
          title={{
            content: "Launchpad Alliances",
          }}
          desc={{
            content: (
              <div>
                <p className="opacity-75">
                  At Nebula Dynamics, we believe that the most powerful
                  advancement happens when global leaders and mission crews come
                  together. Our Aegis Alliance invites strategically responsible
                  companies, institutions, and aerospace leaders to join forces
                  with us in creating measurable and secure mission outcomes for
                  the benefit of all.
                </p>
                <div className="mt-8">
                  <ButtonLink to={"/contact"}>ESG Alliance Uplink</ButtonLink>
                </div>
              </div>
            ),
          }}
          as={"h1"}
          align="l"
          className="mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "Your organization’s success can be a force for planetary good."
        </blockquote>
      </Container>
      <div className="relative h-[500px] w-full overflow-hidden border-t border-white/5 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10"></div>
        <LazyImage
          src={"/images/nebula/about.png"}
          alt={"Nebula Strategic Alliance Briefing and Mission Analysis"}
          className="size-full object-cover opacity-50 contrast-125   hover:opacity-100 transition-all duration-1000"
        />
      </div>
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
