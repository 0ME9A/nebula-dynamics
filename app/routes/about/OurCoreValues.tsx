import { ourCoreValues } from "~/src/data/values";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function OurCoreValues() {
  return (
    <Container className="grid md:grid-cols-1   gap-8 min-h-[600px] items-center">
      <div className="space-y-8 mx-auto">
        <SectionHeader
          title={{
            content: "Mission Principles",
          }}
          desc={{
            content: (
              <div className="text-light/70 text-center">
                <p>
                  Our Mission Principles define the ethical framework through
                  which Nebula Dynamics operates — ensuring that every
                  innovation serves the greater good of humanity and the
                  preservation of our planetary home.
                </p>
              </div>
            ),
          }}
        />

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {ourCoreValues.map((item) => (
            <IconCard_v2 key={item.id} data={item} />
          ))}
        </div>
      </div>
    </Container>
  );
}
