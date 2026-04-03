import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Global Recognition on our official website, telemetry, and broadcasts.",
  },
  {
    id: "a2",
    text: "Access to real-time mission reports and impact data for ESG documentation.",
  },
  {
    id: "a3",
    text: "Opportunities for personnel exchange and mission participation.",
  },
  {
    id: "a4",
    text: "Shared branding for joint satellite launches and research campaigns.",
  },
  {
    id: "a5",
    text: "Direct contribution to human expansion and planetary protection protocols.",
  },
];

export default function BenefitsOfPartnership() {
  return (
    <Container className="">
      <div className="grid lg:grid-cols-2 lg:gap-16 items-center">
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
          <SectionHeader
            title={{
              content: "Alliance Benefits",
            }}
            desc={{
              content: (
                <div className="text-light/70">
                  <p>
                    An alliance with Nebula Dynamics offers more than just 
                    strategic alignment. It provides a platform for technological 
                    breakthrough, global recognition, and a direct role in 
                    securing the future of our species.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <h3 className="font-semibold text-accent">Technical & Strategic Value:</h3>
            <ul className="space-y-1">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} className="bg-white/5 border border-white/5 rounded-xl py-4!" />
              ))}
            </ul>
          </div>
        </div>
        <div className="size-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/nebula/gallery-3.png"}
            alt="Strategic alliance and mission telemetry visualization."
            className="size-full object-cover scale-110"
          />
        </div>
      </div>
    </Container>
  );
}
