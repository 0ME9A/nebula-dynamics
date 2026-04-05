import InternshipApplicationForm from "./InternshipApplicationForm";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function HowToApply() {
  return (
    <div className="bg-accent-dark">
      <Container id="cadet-form" className="space-y-8!">
        <SectionHeader
          title={{
            content: "Application Interface",
          }}
          desc={{
            content: (
              <div>
                <p className="opacity-75">
                  Interested candidates can apply by filling out the Cadet
                  Application Form through our neural interface. You may also
                  submit your technical dossier directly to our cadet team via
                  encrypted uplink. Our team reviews every application with
                  precision and will respond within a few cycles.
                </p>
              </div>
            ),
          }}
          align="c"
        />
        <div className="grid lg:grid-cols-12 gap-0 overflow-hidden bs bg-dark!">
          <div className="col-span-12 lg:col-span-5">
            <LazyImage
              src={"/images/nebula/hero.png"}
              alt={"Star Map of Nebula Dynamics Operational Sectors"}
              className="size-full object-cover"
            />
          </div>
          <div className="col-span-12 lg:col-span-7 p-8 md:p-16">
            <InternshipApplicationForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
