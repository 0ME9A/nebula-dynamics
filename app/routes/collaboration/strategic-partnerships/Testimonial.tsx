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
          content: "Voices of Change",
        }}
        desc={{
          content: (
            <div className="text-light/70 text-lg">
              <p>
                Hear from the mission commanders, technical crew, and orbital
                partners whose careers and visions have been shaped by our work.
                Their experiences reflect the impact of innovation, precision,
                and collective expansion.
              </p>
            </div>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3   gap-8">
        <BigTestimonialCard data={testimonials[0]} className="md:col-span-2" />
        {testimonials.slice(1).map((item) => (
          <TestimonialCard key={item.id} data={item} />
        ))}
      </div>
    </Container>
  );
}
