import ButtonLink from "~/src/components/Extended/ButtonLink";
import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function StellarEnergy() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group order-0 lg:order-2">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src={"/images/nebula/gallery-3.png"}
            alt="Dyson swarm and stellar energy harvesting array."
            className="size-full object-cover scale-110 opacity-60   hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="space-y-8 lg:order-1">
          <SectionHeader
            label={{
              content: "Stellar Energy",
            }}
            title={{
              content: "Harvesting the Power of Our Nearest Star",
            }}
            desc={{
              content: (
                <div>
                  <p className="opcity-75">
                    Our Stellar Energy division specializes in Dyson-swarm
                    infrastructure and microwave power transmission, beaming
                    clean energy from solar orbit back to Earth and lunar
                    colonies.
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
              <ListCard_v2 data={{ text: "Dyson Swarm Construction" }} />
              <ListCard_v2 data={{ text: "Microwave Energy Transmission" }} />
              <ListCard_v2 data={{ text: "Stellar Asset Protection" }} />
            </ul>
          </div>
          <ButtonLink to={"/services/stellar-energy"} className="mt-8">
            Transmission Status
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
