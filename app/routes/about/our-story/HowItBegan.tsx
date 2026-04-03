import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function HowItBegan() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
        <div className="size-full aspect-square border-16 border-white max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/activist-a1.webp"}
            alt={""}
            className="size-full object-cover rotate-y-180"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
          <SectionHeader
            title={{
              content: "How It Began",
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-2">
            <p>
              In the year 2021, a group of dedicated individuals — Vishnu Gola,
              Shahil Khan, and Suneel Kumar — came together with a shared vision
              to create a platform that protects and promotes human and civil
              rights in India.
            </p>
            <p>
              What began as a small awareness initiative in Mathura, Uttar
              Pradesh, soon grew into a registered non-profit organization
              recognized for its work in community empowerment and rights
              advocacy.
            </p>
            <p>
              Through grassroots programs, public awareness drives, and legal
              aid initiatives, the foundation has become a trusted voice for
              justice and equality — helping people understand and stand up for
              their fundamental rights.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
