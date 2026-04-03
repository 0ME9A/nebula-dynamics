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
          content: "Stellar News & Mission Logs",
        }}
        desc={{
          content: (
            <div className="text-light/70">
              <p>
                Stay informed about our latest orbital missions, quantum
                breakthroughs, and planetary defense initiatives as we continue
                our mission to secure the future of human civilization among the
                stars.
              </p>
            </div>
          ),
        }}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {blogUpdatesMeta.slice(0, 6).map((item) => (
          <BlogCard_v2 key={item.id} data={item} className="bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-all rounded-xl overflow-hidden" />
        ))}
        <div className="flex flex-col p-4 md:p-8 justify-center bg-accent/20 backdrop-blur-xl border border-accent/30 text-light space-y-4 rounded-xl">
          <p className="text-lg font-medium">
            Stay updated with our latest mission deployments, orbital news, and
            technological breakthroughs.
          </p>
          <ButtonLink to={"/updates"}>
            View Mission Archive
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
