import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveOfTheProgram() {
  return (
    <Container>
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
              The primary objective of this initiative is to ensure that no one
              suffers due to lack of legal knowledge or access to justice. We
              work to make legal literacy a social movement — reaching schools,
              villages, and communities across India.
            </p>
            <p className="italic font-semibold font-title text-lg max-w-xl">
              To build a society where every citizen is legally aware, informed,
              and empowered.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
