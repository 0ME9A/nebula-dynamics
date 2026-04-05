import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";
import ListCard_v2 from "~/src/components/cards/ListCard_v2";

const data = [
  {
    id: "a1",
    text: "Verification of Orbital Safety Codes for all commercial and research satellites.",
  },
  {
    id: "a2",
    text: "Enforcement of Interstellar Labour Rights for deep-space mining and construction swarms.",
  },
  {
    id: "a3",
    text: "Audit of resource extraction cycles against the Galactic Sustainability Framework.",
  },
  {
    id: "a4",
    text: "Certification of zero-waste protocols for all long-range interstellar transit missions.",
  },
  {
    id: "a5",
    text: "Liaison with planetary defense bodies for the implementation of the Ceres Accord.",
  },
  {
    id: "a6",
    text: "Standardization of diplomatic communication protocols for encounter-level ethics.",
  },
];

export default function RegulatoryPriorities() {
  return (
    <Container id="priorities">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
          <SectionHeader
            title={{
              content: "Regulatory Compliance Priorities",
            }}
            desc={{
              content: (
                <p className="opacity-75">
                  Our priorities are set by the evolution of the high frontier,
                  ensuring that as humanity expands, our legal and ethical codes
                  remain the bedrock of our interstellar civilization.
                </p>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <ul className="[&_li]:p-4 [&_li]:bg-accent-dark/20 space-y-1">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} />
              ))}
            </ul>
          </div>
        </div>
        <div className="size-full aspect-square border-16 border-accent-dark h-fit lg:max-w-none shadow-2xl shadow-cyan-500/10">
          {" "}
          <LazyImage
            src={"/images/updates/compliance-priorities.webp"}
            alt="Nebula regulatory dashboard."
            className="size-full object-cover opacity-50 contrast-125   hover:opacity-100 transition-all duration-700"
          />
        </div>
      </div>
    </Container>
  );
}
