import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div className="bg-[#050B15] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-accent/50 to-transparent"></div>
      <Container className="pt-48! pb-24! relative z-10">
        <SectionHeader
          title={{
            content: "Establish Uplink with Command",
            className: "text-5xl md:text-7xl font-black uppercase tracking-tighter italic text-white",
          }}
          desc={{
            content: (
              <div className="text-light/70 max-w-2xl mx-auto">
                <p className="text-xl">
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
