import type { TMember } from "~/src/ts";
import { teamData } from "~/src/data/team";
import SectionHeader from "~/src/components/SectionHeader";
import TeamCard from "~/src/components/cards/TeamCard";
import Container from "~/src/components/Container";

export default function Team() {
  const members = teamData.reduce<TMember[]>(
    (acc, team) => [...acc, ...team.members],
    []
  );

  return (
    <Container>
      <SectionHeader
        title={{
          content: "Mission Crew",
          className: "text-accent! italic font-light",
        }}
        desc={{
          content: (
            <div className="text-light/70">
              <p>
                Led by a dedicated group of orbital commanders, quantum scientists, and
                aerospace engineers, our crew brings together experts from across the 
                globe with a shared goal: the sustainable expansion of human life.
              </p>
            </div>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {members.map((item) => (
          <TeamCard key={item.id} data={item} className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden hover:border-cyan-500/20 transition-all" />
        ))}
      </div>
    </Container>
  );
}
