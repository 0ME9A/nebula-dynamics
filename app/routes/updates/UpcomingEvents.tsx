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
      <div className="flex justify-between gap-16">
        <h2 className="text-xl font-title font-semibold">Upcoming Events</h2>
        <Link to={"/updates#upcoming-events"} className="duration-300 hover:underline shrink-0">
          See All
        </Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {upcomingEventsMeta.map((item) => (
          <EventCard key={item.id} data={item} />
        ))}
      </div>
    </Container>
  );
}
