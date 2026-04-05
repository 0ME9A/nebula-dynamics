import { testimonials } from "~/src/data/testimonials";
import BigTestimonialCard from "~/src/components/cards/BigTestimonialCard";
import TestimonialCard from "~/src/components/cards/TestimonialCard";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Testimonial() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Alliance Intelligence",
        }}
        desc={{
          content: (
            <p className="text-light/70">
              Direct uplink feedback from our Launchpad Partners, Mission Crew,
              and strategic allies. These tactical reports reflect the
              measurable impact of our orbital operations and collaborative
              excellence.
            </p>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 gap-8">
        <BigTestimonialCard
          data={testimonials[0]}
          className="md:col-span-2 rounded-none!"
        />
        {testimonials.slice(1, 5).map((item) => (
          <TestimonialCard
            key={item.id}
            data={item}
            className="rounded-none!"
          />
        ))}
      </div>
    </Container>
  );
}
