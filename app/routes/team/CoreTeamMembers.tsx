import { teamData } from "~/src/data/team";
import SectionHeader from "~/src/components/SectionHeader";
import TeamCard from "~/src/components/cards/TeamCard";
import Container from "~/src/components/Container";

export default function CoreTeamMembers() {
  return (
    <Container className="py-24! lg:py-32!">
      <SectionHeader
        title={{
          content: "Mission Specialists",
          className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
        }}
        align="l"
        className="mx-0! mb-16"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamData[1].members.map((item) => (
          <TeamCard key={item.id} data={item} />
        ))}
      </div>
    </Container>
  );
}
