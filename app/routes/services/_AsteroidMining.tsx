import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function AsteroidMining() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src={"/images/nebula/gallery-4.png"}
            alt="Futuristic asteroid mining base with robotic excavators."
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
        </div>
        <div className="space-y-8">
          <SectionHeader
            label={{
              content: "Asteroid Mining",
            }}
            title={{
              content: "Fueling the Future with Off-World Resources",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    Our Asteroid Mining operations focus on the sustainable
                    extraction of rare cosmic elements and Helium-3 from the
                    Main Belt, providing the raw materials for interstellar
                    expansion.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <h3>Key Focus Areas:</h3>
            <ul className="space-y-2">
              <ListCard_v2 data={{ text: "Deep Space Extraction" }} />
              <ListCard_v2 data={{ text: "Autonomous Fleet Coordination" }} />
              <ListCard_v2
                data={{ text: "Extraterrestrial Resource Ethics" }}
              />
            </ul>
          </div>
          <ButtonLink to={"/services/asteroid-mining"} className="mt-8">
            Resource Ledger
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
