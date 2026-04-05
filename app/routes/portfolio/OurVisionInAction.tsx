import { impactStatsByNumbers } from "~/src/data/impactStats";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import ImpactCard from "~/src/components/cards/ImpactCard";
import Container from "~/src/components/Container";

export default function OurVisionInAction() {
  const is = impactStatsByNumbers;
  return (
    <Container className="space-y-16!">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <SectionHeader
          title={{
            content: "Mission Protocols in Action",
          }}
          desc={{
            content: (
              <div className="opacity-75">
                <p>
                  Through our orbital deployments, quantum research initiatives,
                  and planetary defense drills, we are transforming theoretical
                  science into mission success and cosmic curiosity into human
                  prosperity.
                </p>
              </div>
            ),
          }}
          align="l"
          className="mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "Every act of innovation plants the seed of interstellar security."
        </blockquote>
      </div>
      <div className="aspect-video overflow-hidden border-16 border-accent-dark bg-accent backdrop-blur-xl shadow-2xl shadow-accent/30">
        <LazyImage
          src="/images/nebula/missions.png"
          alt="Nebula Mission Control Center Operations"
          className="size-full object-cover opacity-60 contrast-125   hover:opacity-100 transition-all duration-700 hover:scale-105"
        />
      </div>
      <div className="grid grid-cols-12   gap-8">
        <ImpactCard
          data={is[0]}
          className="col-span-12 sm:col-span-7 bg-white/5 border border-white/5 overflow-hidden"
        />
        <ImpactCard
          data={is[1]}
          className="col-span-12 sm:col-span-5 bg-white/5 border border-white/5 overflow-hidden"
        />
        <ImpactCard
          data={is[2]}
          className="col-span-12 md:col-span-4 bg-white/5 border border-white/5 overflow-hidden"
        />
        <ImpactCard
          data={is[3]}
          className="col-span-12 md:col-span-4 bg-white/5 border border-white/5 overflow-hidden"
        />
        <ImpactCard
          data={is[4]}
          className="col-span-12 md:col-span-4 bg-white/5 border border-white/5 overflow-hidden"
        />
        <ImpactCard
          data={is[5]}
          className="col-span-12 sm:col-span-5 bg-white/5 border border-white/5 overflow-hidden"
        />
        <ImpactCard
          data={is[6]}
          className="col-span-12 sm:col-span-7 bg-white/5 border border-white/5 overflow-hidden"
        />
      </div>
    </Container>
  );
}
