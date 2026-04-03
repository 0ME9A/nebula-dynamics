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
      <Container className="col-span-12 lg:col-span-8 p-0! space-y-8!">
        <div className="flex justify-between gap-16">
          <h2 className="text-xl font-title font-semibold">
            Recent Activities & Campaigns
          </h2>
          <Link to={"/updates#recent-articles"} className="duration-300 hover:underline shrink-0">
            See All
          </Link>
        </div>
        <div className="grid gap-4">
          {blogUpdatesMeta.map((item) => (
            <BigBlogCard key={item.id} data={item} className="bg-white" />
          ))}
        </div>
      </Container>
      <Container className="col-span-full lg:col-span-4 p-0! space-y-8! w-full">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-title font-semibold">Ongoing Projects</h2>
        </div>
        <div className="grid gap-4">
          {ongoingProjectsMeta.map((item) => (
            <OngoingProjectCard key={item.id} data={item} />
          ))}
        </div>
      </Container>
    </Container>
  );
}
