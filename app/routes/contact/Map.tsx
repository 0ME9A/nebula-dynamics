import { companyInfo } from "~/src/data/siteData";
import Container from "~/src/components/Container";

type TProps = {
  className?: string;
};

export default function Map({ className }: TProps) {
  return (
    <Container className="space-y-8!">
      <div className="space-y-2">
        <h3 className="text-3xl italic text-white">
          Sector{" "}
          <span className="text-accent underline decoration-cyan-500/20 underline-offset-4">
            Coordinates
          </span>
        </h3>
        <p className="uppercase text-xs text-light/75">
          Physical hub for terrestrial operations.
        </p>
      </div>
      <figure
        className={`relative h-[800px] overflow-hidden border-16 border-accent-dark group ${className || ""}`}
      >
        <iframe
          src={companyInfo.address.headOffice.googleMap}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale invert"
          title={"Google Map showing the location of Nebula Dynamics Command"}
        ></iframe>
      </figure>
    </Container>
  );
}
