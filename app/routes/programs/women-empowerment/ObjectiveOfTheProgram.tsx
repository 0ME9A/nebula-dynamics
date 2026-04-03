import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveOfTheProgram() {
  return (
    <Container className="">
      <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
        <div className="size-full aspect-square border-16 border-light max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/women.webp"}
            alt="Women standing together in solidarity, symbolizing empowerment, confidence, and equality."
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
              Our goal is to enable women to know their rights, access education
              and employment, and participate in social decision-making without
              fear or discrimination.
            </p>
            <p>
              We aim to build an inclusive environment where every woman can
              live with respect, choice, and confidence.
            </p>
            <p className="italic font-semibold font-title text-lg max-w-xl">
              To ensure equality, dignity, and opportunity for every woman.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
