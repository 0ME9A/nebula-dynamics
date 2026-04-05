import { companyInfo } from "~/src/data/siteData";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function HowToDonate() {
  return (
    <Container id="funding-protocols">
      <SectionHeader
        title={{
          content: "Strategic Funding Protocols",
        }}
        desc={{
          content: (
            <p className="opacity-75">
              Nebula Dynamics utilizes secure, quantum-ready financial uplinks
              to process mission funding. Choose your preferred regional
              protocol below to initiate your strategic investment.
            </p>
          ),
        }}
      />

      <div className="w-full aspect-21/9 border-16 border-white/5 bg-white/5 backdrop-blur-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 group">
        <img
          src="/images/nebula/funding-gate.png"
          alt="Secure Financial Uplink"
          className="size-full object-cover"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-12 space-y-6 backdrop-blur-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl italic group-hover:opacity-20 transition-opacity">
            01
          </div>
          <div className="inline-flex px-3 py-1 bg-accent/20 border border-accent/30 text-[10px] font-black tracking-widest text-accent uppercase">
            In-System Protocol (India)
          </div>
          <h3 className="text-3xl font-black uppercase tracking-tighter italic text-white">
            Razorpay Uplink
          </h3>
          <p className="text-light/60">
            Optimized for missions within the India Sector. Supports UPI, Net
            Banking, and Regional Credit Nodes. Instant mission certification
            provided.
          </p>
          <ButtonLink to={"#"} className="relative z-10">
            Initiate Uplink
          </ButtonLink>
          <div className="pt-6 border-t border-white/5 flex gap-2">
            <img
              src="/images/nebula/upi.png"
              alt="UPI"
              className="size-10 transition-all cursor-crosshair"
            />
            <img
              src="/images/nebula/visa.png"
              alt="Visa"
              className="size-10 transition-all cursor-crosshair"
            />
            <img
              src="/images/nebula/mastercard.png"
              alt="Mastercard"
              className="size-10 transition-all cursor-crosshair"
            />
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-12 space-y-6 backdrop-blur-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl italic group-hover:opacity-20 transition-opacity">
            02
          </div>
          <div className="inline-flex px-3 py-1 bg-accent/20 border border-accent/30 text-[10px] font-black tracking-widest text-accent uppercase">
            Global Trans-Sector Protocol
          </div>
          <h3 className="text-3xl font-black uppercase tracking-tighter italic text-white">
            Stripe Network
          </h3>
          <p className="text-light/60">
            Secure global gateway for international alliance partners and
            off-world entities. Supports all major interstellar currencies and
            digital payment methods.
          </p>
          <ButtonLink to={"#"} className="relative z-10">
            Initiate Uplink
          </ButtonLink>
          <div className="pt-6 border-t border-white/5 flex gap-2">
            <img
              src="/images/nebula/stripe-badge.png"
              alt="Stripe"
              className="size-10 transition-all cursor-crosshair"
            />
            <img
              src="/images/nebula/apple-pay.png"
              alt="Apple Pay"
              className="size-10 transition-all cursor-crosshair"
            />
            <img
              src="/images/nebula/google-pay.png"
              alt="Google Pay"
              className="size-10 transition-all cursor-crosshair"
            />
          </div>
        </div>
      </div>

      <div className="mt-16 space-y-4 px-12 py-8 bg-white/5 border border-white/5 backdrop-blur-sm">
        <p className="text-xs font-black uppercase tracking-widest text-white/40 italic">
          // NOTICE: All tactical capital transfers are encrypted via AES-256
          protocols.
        </p>
        <p className="text-sm text-light/50">
          For large-scale mission endowments or corporate alliance funding
          exceeding $50,000, please contact{" "}
          <strong className="text-accent underline cursor-pointer">
            {companyInfo.email.accounts}
          </strong>{" "}
          directly for direct wire protocols.
        </p>
      </div>
    </Container>
  );
}
