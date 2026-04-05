import { blogUpdatesMeta, ongoingProjectsMeta } from "~/src/data/blogsUpdates";
import { Link } from "react-router";
import OngoingProjectCard from "~/src/components/cards/OngoingProjectCard";
import BigBlogCard from "~/src/components/cards/BigBlogCard";
import Container from "~/src/components/Container";

export default function RecentActivitiesCampaigns() {
  return (
    <Container
      as={"div"}
      id="recent-articles"
      className="grid grid-cols-12 gap-8! space-x-0! scroll-mt-28 md:scroll-mt-40"
    >
      <Container className="col-span-12 lg:col-span-8 p-0! space-y-8! my-0!">
        <div className="flex justify-between items-center gap-16 border-b border-white/5">
          <h2 className="text-2xl font-title">
            Mission Logs & Tactical Briefs
          </h2>
          <Link
            to={"/updates#recent-articles"}
            className="text-xs font-bold tracking-widest uppercase text-accent hover:text-white transition-colors duration-300 shrink-0"
          >
            [ View All Intel ]
          </Link>
        </div>
        <div className="grid gap-6">
          {blogUpdatesMeta.map((item) => (
            <BigBlogCard
              key={item.id}
              data={item}
              className="bg-white/2! border border-white/5 rounded-none!"
            />
          ))}
        </div>
      </Container>
      <Container className="col-span-full lg:col-span-4 p-0! space-y-8! w-full">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <h2 className="text-2xl font-title">
            Active Operations
          </h2>
        </div>
        <div className="grid gap-6">
          {ongoingProjectsMeta.map((item) => (
            <OngoingProjectCard
              key={item.id}
              data={item}
              className="rounded-none!"
            />
          ))}
        </div>
      </Container>
    </Container>
  );
}
