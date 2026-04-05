import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function HowItBegan() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="size-full aspect-square border-16 border-accent-dark bg-accent-dark overflow-hidden max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/nebula/gallery-2.png"}
            alt={"Early Orbital Research Hub"}
            className="size-full object-cover"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 text-light/70">
          <SectionHeader
            title={{
              content: "The Nebula Genesis",
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <p>
              In the year 2024, a group of dedicated orbital pioneers — Major
              Dr. Aris Thorne, Dr. Eliana Vance, and Captain Jaxen Kael — came
              together with a shared vision to bridge the gap between Earth and
              the lunar surface.
            </p>
            <p>
              What began as a small research initiative in Low Earth Orbit soon
              grew into a global leader in space technology, recognized for its
              work in planetary defense and sustainable habitation.
            </p>
            <p>
              Through advanced engineering, quantum satellite grids, and lunar
              logistics, the Agency has become a trusted voice for human
              expansion — helping our species protect its home while exploring
              the unknown.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
