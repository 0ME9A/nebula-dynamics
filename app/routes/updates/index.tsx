import type { Route } from "./+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import RecentActivitiesCampaigns from "./RecentActivitiesCampaigns";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import InfoSection from "~/src/components/InfoSection";
import Divider from "~/src/components/Divider";
import UpcomingEvents from "./UpcomingEvents";
import Testimonial from "./Testimonial";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.updates();
}

export default function index() {
  return (
    <Main>
      <div className="bg-light">
        <Hero />
        <RecentActivitiesCampaigns />
        <Divider />
        <UpcomingEvents />
      </div>
      <Testimonial />
      <InfoSection
        title={"Contribute or Collaborate"}
        desc={
          <>
            <p>
              Want to be part of our upcoming programs? Join as a volunteer,
              partner, or donor and make a lasting impact in your community.
            </p>
            <div className="mt-4 flex gap-4 flex-wrap items-center">
              <ButtonLink to={"/get-involved/volunteer#join-us"}>
                Join as a Volunteer
              </ButtonLink>
              <ButtonLink to={"/donate"} variant="outline">
                Donate Now
              </ButtonLink>
            </div>
          </>
        }
        card={{
          title: "Our Collaboration Approach",
          desc: "We believe in long-term, mutually beneficial relationships that focus on impact, accountability, and inclusion. Our partnerships are structured around measurable goals, transparent reporting, and community participation.",
          extra: (
            <blockquote className="italic font-title font-semibold text-lg">
              "Every collaboration is a step closer to justice for all."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
