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
      <Hero />
      <RecentActivitiesCampaigns />
      <Divider />
      <UpcomingEvents />
      <Divider />
      <Testimonial />
      <InfoSection
        title={"Collaborate on the Future"}
        desc={
          <div className="">
            <p className="opacity-75">
              Want to be part of our upcoming missions? Join as a cadet,
              strategic partner, or ESG ally and contribute to human expansion.
            </p>
            <div className="mt-8 flex gap-4 flex-wrap items-center">
              <ButtonLink to={"/collaboration/internship"}>
                Apply for Cadet Program
              </ButtonLink>
              <ButtonLink to={"/collaboration/ventures"} variant="outline">
                Explore Ventures
              </ButtonLink>
            </div>
          </div>
        }
        card={{
          title: "Our Alliance Approach",
          desc: "We believe in long-term, mutually beneficial relationships that focus on innovation, security, and global expansion. Our partnerships are structured around measurable mission goals, transparent telemetry, and planetary participation.",
          extra: (
            <blockquote className="italic font-title text-xl text-accent-dark mt-4">
              "Every collaboration is a step closer to the stars for all."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
