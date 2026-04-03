import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Collaborate on groundbreaking orbital technology and deep space hardware.",
  },
  {
    id: "a2",
    text: "Expand your reach into new celestial markets and planetary resource networks.",
  },
  {
    id: "a3",
    text: "Align with a global leader in orbital safety, security, and humanitarian SpaceTech.",
  },
  {
    id: "a4",
    text: "Drive real innovation through shared telemetry, R&D, and mission-focused action.",
  },
];

export default function WhyPartnerWithUs() {
  return (
    <Container className="">
      <div className="grid lg:grid-cols-2 lg:gap-16 items-center">
        <div className="size-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/nebula/gallery-3.png"}
            alt="Collaborative orbital outpost and technical alliance hub."
            className="size-full object-cover scale-110"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
          <SectionHeader
            title={{
              content: "Why Align With Nebula",
            }}
            desc={{
              content: (
                <div className="text-light/70">
                  <p>
                    Partnering with Nebula Dynamics means joining a global 
                    network of innovators dedicated to securing the high 
                    frontier and advancing the human species. 
                  </p>
                  <p className="italic font-semibold font-title text-accent mt-4">
                    True progress is a mission shared by many, but led by vision.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <h3 className="font-semibold text-accent">Strategic Advantages:</h3>
            <ul className="space-y-1">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} className="bg-white/5 border border-white/5 rounded-xl py-4!" />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
}
