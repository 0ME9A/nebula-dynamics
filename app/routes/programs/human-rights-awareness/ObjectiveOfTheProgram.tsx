import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveOfTheProgram() {
  return (
    <Container className="">
      <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
        <div className="size-full aspect-square border-16 border-light max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/learn.webp"}
            alt="A community awareness session where people gather to learn about their rights, symbolizing education, justice, and collective empowerment."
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
              Our mission is to take human rights education beyond classrooms
              and legal books — into villages, schools, workplaces, and
              communities where awareness can truly change lives.
            </p>
            <p className="italic font-semibold font-title text-lg max-w-xl">
              To create an informed and aware society where every individual
              knows their rights, duties, and the means to seek justice.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
