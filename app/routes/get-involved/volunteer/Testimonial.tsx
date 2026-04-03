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
          content: "Mission Debriefs",
        }}
        desc={{
          content: (
            <div className="text-light/70">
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
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        <BigTestimonialCard data={testimonials[0]} className="md:col-span-1 border border-white/5 bg-white/5 rounded-3xl" />
        <div className="md:col-span-2 grid md:grid-cols-2 gap-4 md:gap-8">
          {testimonials.slice(1, 3).map((item) => (
            <TestimonialCard key={item.id} data={item} className="bg-white/5 border border-white/5 rounded-3xl" />
          ))}
        </div>
      </div>
    </Container>
  );
}
