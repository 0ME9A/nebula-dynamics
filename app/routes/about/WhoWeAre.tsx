import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function WhoWeAre() {
  return (
    <Container>
      <div>
        <SectionHeader
          title={{
            content: "Who We Are",
            className: "text-accent!",
          }}
          desc={{
            content: (
              <div className="text-light/70">
                <p>
                  Nebula Dynamics was established by a group of orbital pioneers 
                  — Major Dr. Aris Thorne, Dr. Eliana Vance, and Captain Jaxen 
                  Kael — with a vision to bridge the gap between Earth and the 
                  lunar surface. The Agency operates across global sentinel 
                  stations and orbital hubs, connecting humanity with the 
                  resources, knowledge, and infrastructure of the cosmos.
                </p>
              </div>
            ),
          }}
        />
      </div>
      <div className="w-full aspect-4/2 border-8 border-white/5 bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 mb-12">
        <LazyImage
          src={"/images/nebula/missions.png"}
          alt={"Lunar Base Operation"}
          className="size-full object-cover"
        />
      </div>
      <p className="max-w-2xl mx-auto text-center text-light/80 italic font-medium">
        From identifying planetary threats with the Aegis protocol to establishing 
        the first sustainable lunar habitats, we continue to push the boundaries 
        of what is possible for our species.
      </p>
    </Container>
  );
}
