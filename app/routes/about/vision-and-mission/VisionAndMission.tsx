import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const mission = [
  {
    id: "a1",
    text: "Educate people about their constitutional and human rights.",
  },
  {
    id: "a2",
    text: "Empower communities to raise their voices against injustice and inequality.",
  },
  {
    id: "a3",
    text: "Advocate for policy changes that protect civil and social rights.",
  },
  {
    id: "a4",
    text: "Support women, youth, and vulnerable groups through community-driven programs.",
  },
  {
    id: "a5",
    text: "Collaborate with local institutions, legal experts, and volunteers to promote sustainable social impact.",
  },
];

export default function VisionAndMission() {
  return (
    <div className="bg-light">
      <Container className="">
        <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="size-full aspect-square border-16 border-white max-w-[600px] lg:max-w-none">
            <LazyImage
              src={"/images/hands-a2.webp"}
              alt={
                "Silhouettes of people raising their hands towards the sky, symbolizing hope and equality"
              }
              className="size-full object-cover rotate-y-180"
            />
          </div>
          <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
            <SectionHeader
              title={{
                content: "Our Vision",
              }}
              desc={{
                content: (
                  <>
                    <p>
                      To build a just, inclusive, and compassionate society
                      where human rights are respected, protected, and fulfilled
                      for all.
                    </p>
                    <p>
                      Our vision reflects our unwavering belief that faith in
                      humanity is the foundation of a peaceful and equitable
                      world.
                    </p>
                  </>
                ),
              }}
              align="l"
              className="mx-0!"
            />
            <p className="italic font-semibold font-title max-w-xl">
              We envision communities where every individual — especially the
              marginalized and voiceless — can live without fear,
              discrimination, or injustice.
            </p>
          </div>
        </div>
      </Container>
      <Container>
        <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
            <SectionHeader
              title={{
                content: "Our Mission",
              }}
              desc={{
                content: (
                  <p>
                    To defend civil liberties, empower individuals, and promote
                    equality through awareness, education, and advocacy.
                  </p>
                ),
              }}
              align="l"
              className="mx-0!"
            />
            <div className="space-y-4">
              <h3 className="font-semibold font-title">
                Through our mission, we strive to:
              </h3>
              <ul className="[&_li]:p-4 [&_li]:bg-white space-y-1">
                {mission.map((item) => (
                  <ListCard_v2 key={item.id} data={item} />
                ))}
              </ul>
            </div>
          </div>
          <div className="size-full aspect-square border-16 border-white max-w-[600px] lg:max-w-none">
            <LazyImage
              src={"/images/hands.webp"}
              alt={
                "Group of diverse hands united together, representing teamwork and empowerment"
              }
              className="size-full object-cover rotate-y-180"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
