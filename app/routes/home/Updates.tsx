import { blogUpdatesMeta } from "~/src/data/blogsUpdates";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import BlogCard_v2 from "~/src/components/cards/BlogCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Updates() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Mission Intelligence & Logs",
        }}
        desc={{
          content: (
            <div>
              <p className="opacity-75">
                Stay updated with our latest orbital missions, quantum
                breakthroughs, and planetary defense initiatives. Real-time
                intelligence from the front lines of space civilization.
              </p>
            </div>
          ),
        }}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogUpdatesMeta.slice(0, 6).map((item) => (
          <BlogCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-all overflow-hidden"
          />
        ))}
        <div className="flex flex-col p-4 md:p-8 justify-center bg-accent-dark backdrop-blur-xl border border-accent text-light space-y-4">
          <p className="text-lg font-medium italic">
            SECTOR-SPECIFIC UPDATES // ORBITAL TELEMETRY // MISSION LOGS
          </p>
          <ButtonLink to={"/updates"}>View Mission Archive</ButtonLink>
        </div>
      </div>
    </Container>
  );
}
