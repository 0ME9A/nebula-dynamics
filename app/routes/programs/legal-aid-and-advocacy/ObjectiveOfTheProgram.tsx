import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveOfTheProgram() {
  return (
    <Container className="">
      <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
        <div className="size-full aspect-square border-16 border-light max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/statue.webp"}
            alt="Books of law and scales of justice symbolizing legal awareness and access to justice."
            className="size-full object-cover rotate-y-180"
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
              Our mission is to bridge the gap between people and the legal
              system — empowering individuals to understand their rights, seek
              help, and fight for justice fearlessly.
            </p>
            <p className="italic font-semibold font-title text-lg max-w-xl">
              To provide accessible legal support and promote justice through
              awareness, representation, and advocacy.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
