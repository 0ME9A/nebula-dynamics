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
            <p>
              Hear from the individuals, volunteers, and partners whose lives
              and communities have been touched by our work. Their experiences
              reflect the impact of awareness, empowerment, and collective
              action.
            </p>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        <BigTestimonialCard data={testimonials[0]} className="md:col-span-2" />
        {testimonials.slice(1).map((item) => (
          <TestimonialCard key={item.id} data={item} />
        ))}
      </div>
    </Container>
  );
}
