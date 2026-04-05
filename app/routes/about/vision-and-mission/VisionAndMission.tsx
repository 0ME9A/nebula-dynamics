import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const mission = [
  {
    id: "a1",
    text: "Engineer the next generation of orbital infrastructure and quantum grids.",
  },
  {
    id: "a2",
    text: "Protect planetary interests through the Aegis global defense protocol.",
  },
  {
    id: "a3",
    text: "Establish sustainable modular habitats for long-term human presence in space.",
  },
  {
    id: "a4",
    text: "Lead the development of deep space logistics and resource recovery networks.",
  },
  {
    id: "a5",
    text: "Collaborate with international agencies and pioneers to ensure safe cosmic expansion.",
  },
];

export default function VisionAndMission() {
  return (
    <div className="bg-primary py-16">
      <Container>
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="size-full aspect-square border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl overflow-hidden max-w-[600px] lg:max-w-none shadow-2xl shadow-cyan-500/20">
            <LazyImage
              src={"/images/nebula/gallery-1.png"}
              alt={
                "A futuristic rendering of humanity's expansion into the stars."
              }
              className="size-full object-cover"
            />
          </div>
          <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
            <SectionHeader
              title={{
                content: "Our Vision",
              }}
              desc={{
                content: (
                  <>
                    <p className="text-light/70 text-lg">
                      To build a secure, multi-planetary, and advanced human
                      civilization where every frontier is explored with
                      precision and responsibility.
                    </p>
                    <p className="text-light/70 text-lg">
                      Our vision reflects our unwavering belief that innovation
                      and curiosity are the foundation of a prosperous and
                      united species.
                    </p>
                  </>
                ),
              }}
              align="l"
              className="mx-0!"
            />
            <p className="italic font-title text-accent-dark text-xl max-w-xl">
              We envision a future where every individual can look at the stars
              not as a dream, but as a destination.
            </p>
          </div>
        </div>
      </Container>
      <Container className="">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
            <SectionHeader
              title={{
                content: "Our Mission",
              }}
              desc={{
                content: (
                  <p className="text-light/70 text-lg">
                    To architect the technological backbone of human expansion,
                    secure our orbital pathways, and empower exploration through
                    advanced engineering and quantum discovery.
                  </p>
                ),
              }}
              align="l"
              className="mx-0!"
            />
            <div className="space-y-4">
              <h3 className="font-black text-white/40 uppercase text-xs tracking-widest italic">
                Through our mission, we strive to:
              </h3>
              <ul className="space-y-1">
                {mission.map((item) => (
                  <ListCard_v2
                    key={item.id}
                    data={item}
                    className="bg-white/5 border border-white/5 py-4! text-white/80"
                  />
                ))}
              </ul>
            </div>
          </div>
          <div className="size-full aspect-square border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl overflow-hidden max-w-[600px] lg:max-w-none shadow-2xl shadow-cyan-500/20">
            <LazyImage
              src={"/images/nebula/gallery-3.png"}
              alt={"Nebula Mission Control and satellite monitoring."}
              className="size-full object-cover"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
