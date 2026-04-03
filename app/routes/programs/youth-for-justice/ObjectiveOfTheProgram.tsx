import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveOfTheProgram() {
  return (
    <Container className="">
      <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
        <div className="size-full aspect-square border-16 border-light max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/youth.webp"}
            alt="Youth standing together with raised hands, representing unity, leadership, and active participation in social justice."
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
              Our goal is to engage youth in rights-based education, community
              leadership, and social advocacy — turning awareness into action
              and empathy into empowerment.
            </p>
            <p className="italic font-semibold font-title text-lg max-w-xl">
              To create a generation of aware, active, and responsible citizens
              who stand for justice and equality.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
