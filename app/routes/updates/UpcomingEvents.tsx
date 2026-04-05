import { upcomingEventsMeta } from "~/src/data/blogsUpdates";
import { Link } from "react-router";
import EventCard from "~/src/components/cards/EventCard";
import Container from "~/src/components/Container";

export default function UpcomingEvents() {
  return (
    <Container
      id="upcoming-events"
      className="space-y-8! scroll-mt-28 md:scroll-mt-40"
    >
      <div className="flex justify-between items-center gap-16 border-b border-white/5">
        <h2 className="text-2xl font-title">
          Launch Schedule & Mission Briefs
        </h2>
        <Link
          to={"/updates#upcoming-events"}
          className="text-xs font-bold tracking-widest uppercase text-accent hover:text-white transition-colors duration-300 shrink-0"
        >
          [ Full Calendar ]
        </Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {upcomingEventsMeta.map((item) => (
          <EventCard key={item.id} data={item} className="rounded-none!" />
        ))}
      </div>
    </Container>
  );
}
