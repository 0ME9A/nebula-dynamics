import { intern } from "~/src/data/testimonials";
import BigTestimonialCard from "~/src/components/cards/BigTestimonialCard";
import TestimonialCard from "~/src/components/cards/TestimonialCard";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Testimonial() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Cadet Debriefs",
        }}
        desc={{
          content: (
            <div>
              <p className="opacity-75">
                Our cadets come from diverse academic backgrounds but share the
                same commitment to technological advancement. Their stories
                highlight the skills they gained, the missions they supported,
                and the vision they discovered along the way.
              </p>
            </div>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3   gap-8">
        <BigTestimonialCard data={intern[0]} className="md:col-span-1" />
        <div className="md:col-span-2 grid md:grid-cols-2   gap-8">
          {intern.slice(1, 3).map((item) => (
            <TestimonialCard key={item.id} data={item} />
          ))}
        </div>
      </div>
    </Container>
  );
}
