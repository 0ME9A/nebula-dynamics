import { SiRazorpay } from "react-icons/si";
import { FaStripe } from "react-icons/fa6";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function HowToDonate() {
  return (
    <Container id="funding-protocols" className="py-24! lg:py-32! scroll-mt-32">
      <SectionHeader
        title={{
          content: "Secure Funding Protocols",
          className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
        }}
        desc={{
          content: (
            <div className="text-light/70 text-lg max-w-3xl mt-6">
              <p>
                Initiate capital transfer safely and instantly through our 
                verified and encrypted orbital gateways.
              </p>
            </div>
          ),
        }}
        align="l"
        className="mx-0!"
      />
      <div className="w-full aspect-21/9 border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden shadow-2xl shadow-cyan-500/10 mb-16 group">
        <LazyImage
          src={"/images/nebula/hero.png"}
          alt="Secure encrypted terminal for capital transfer"
          className="size-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
        />
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-12 rounded-[2.5rem] space-y-6 backdrop-blur-xl relative overflow-hidden group">
          <SiRazorpay
            className="size-64 absolute -bottom-10 -right-10 opacity-5 text-accent group-hover:opacity-10 transition-opacity"
            aria-hidden={true}
          />
          <div className="inline-flex px-3 py-1 bg-accent/20 border border-accent/30 rounded-full text-[10px] font-black tracking-widest text-accent uppercase">
            Protocol Alpha
          </div>
          <h3 className="text-4xl font-black font-title italic text-white uppercase tracking-tighter">Domestic Capital</h3>
          <h4 className="text-accent font-bold uppercase tracking-widest text-xs">Uplink: RAZORPAY (Region 1)</h4>

          <ul className="space-y-3 text-light/60 font-bold italic">
            <li className="flex items-center gap-2"><span className="text-accent">»</span> Unified Payments (UPI)</li>
            <li className="flex items-center gap-2"><span className="text-accent">»</span> Secure Debit/Credit Assets</li>
            <li className="flex items-center gap-2"><span className="text-accent">»</span> Digital Net-Link</li>
          </ul>

          <ButtonLink to={"/donate/razorpay"} className="relative z-10">Initiate Uplink</ButtonLink>
        </div>

        <div className="bg-white/5 border border-white/10 p-12 rounded-[2.5rem] space-y-6 backdrop-blur-xl relative overflow-hidden group">
          <FaStripe
            className="size-64 absolute -bottom-10 -right-10 opacity-5 text-accent group-hover:opacity-10 transition-opacity"
            aria-hidden={true}
          />
          <div className="inline-flex px-3 py-1 bg-accent/20 border border-accent/30 rounded-full text-[10px] font-black tracking-widest text-accent uppercase">
            Protocol Beta
          </div>
          <h3 className="text-4xl font-black font-title italic text-white uppercase tracking-tighter">Global Investment</h3>
          <h4 className="text-accent font-bold uppercase tracking-widest text-xs">Uplink: STRIPE (Region 2)</h4>

          <ul className="space-y-3 text-light/60 font-bold italic">
            <li className="flex items-center gap-2"><span className="text-accent">»</span> Multi-Currency Support</li>
            <li className="flex items-center gap-2"><span className="text-accent">»</span> Global Credit Hardware</li>
            <li className="flex items-center gap-2"><span className="text-accent">»</span> Institutional Wallets</li>
          </ul>

          <ButtonLink to={"/donate/stripe"} className="relative z-10">Initiate Uplink</ButtonLink>
        </div>
      </div>
      <div className="mt-16 space-y-4 px-12 py-8 bg-white/5 border border-white/5 rounded-3xl backdrop-blur-sm">
        <p className="text-light/50 font-bold italic flex items-center gap-3">
          <span className="text-accent text-xl">🔒</span> Telemetry encryption is 100% secure via RSA-4096.
        </p>
        <p className="text-light/50 font-bold italic flex items-center gap-3">
          <span className="text-accent text-xl">📩</span> An official Mission Funding Certificate will be dispatched via secure channel.
        </p>
      </div>
    </Container>
  );
}
