import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveOfTheProgram() {
  return (
    <Container className="">
      <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
        <div className="size-full aspect-square border-16 border-light max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/volunteer.webp"}
            alt="Volunteers interacting with community members during an outreach activity, symbolizing support, awareness, and grassroots engagement."
            className="size-full object-cover"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
          <SectionHeader
            title={{
              content: "Objective of the Program",
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-2">
            <p>
              This initiative aims to make{" "}
              <strong>justice, equality, and education accessible</strong> to
              every person, regardless of their location or background. We work
              to bridge the gap between awareness and action — taking knowledge
              directly to the people.
            </p>
            <p className="italic font-semibold font-title text-lg max-w-xl">
              To empower local communities through awareness, participation, and
              access to rights and resources.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
