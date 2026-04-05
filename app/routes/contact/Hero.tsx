import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <Container className="relative">
        <SectionHeader
          title={{
            content: "Establish Uplink with Command",
          }}
          desc={{
            content: (
              <div>
                <p>
                  Whether you want to enlist as a cadet, form a strategic
                  alliance, or simply learn more about our missions — the crew
                  at Nebula Dynamics is always ready to establish a secure
                  connection.
                </p>
              </div>
            ),
          }}
          as={"h1"}
        />
      </Container>
    </div>
  );
}
