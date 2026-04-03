import { companyInfo } from "~/src/data/siteData";
import Container from "~/src/components/Container";

type TProps = {
  className?: string;
};

export default function Map({ className }: TProps) {
  return (
    <Container className="space-y-8! py-24!">
      <div className="space-y-2">
        <h3 className="font-black text-3xl uppercase tracking-tighter italic text-white">
          Sector <span className="text-accent underline decoration-cyan-500/20 underline-offset-4">Coordinates</span>
        </h3>
        <p className="text-light/50 font-bold uppercase tracking-widest text-xs">
          Physical hub for terrestrial operations.
        </p>
      </div>
      <figure className={`relative h-[50vh] mt-8 rounded-3xl overflow-hidden border border-white/10 group ${className || ""}`}>
        <iframe
          src={companyInfo.address.headOffice.googleMap}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full bg-[#050B15]"
          title={"Google Map showing the location of Nebula Dynamics Command"}
        ></iframe>
        <div className="absolute inset-0 pointer-events-none border-8 border-[#0A1221] rounded-3xl"></div>
      </figure>
    </Container>
  );
}
