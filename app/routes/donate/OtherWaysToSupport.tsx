import {
  PiCalendarCheckBold,
  PiMegaphoneBold,
  PiHandshakeBold,
  PiUsersThreeBold,
} from "react-icons/pi";
import { companyInfo } from "~/src/data/siteData";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "o1",
    title: "Recurring Mission Support",
    desc: "Help sustain long-term orbital programs through consistent monthly mission credits.",
    icon: <PiCalendarCheckBold />,
  },
  {
    id: "o2",
    title: "Sponsor a Sector",
    desc: "Direct your investment toward specific initiatives like Orbital Cleanup or Planetary Defense.",
    icon: <PiMegaphoneBold />,
  },
  {
    id: "o3",
    title: "Institutional Alliances",
    desc: "Strengthen impact by partnering through corporate R&D or institutional collaboration.",
    icon: <PiHandshakeBold />,
  },
  {
    id: "o4",
    title: "Enlist as Fellow",
    desc: "Join our digital research campaigns and contribute through your engineering expertise.",
    icon: <PiUsersThreeBold />,
  },
];

export default function OtherWaysToSupport() {
  return (
    <Container className="py-24! lg:py-32! grid lg:grid-cols-2 gap-16 items-center">
      <div className="lg:order-2 space-y-8">
        <SectionHeader
          title={{
            content: "Alternative Support",
            className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
          }}
          desc={{
            content: (
              <div className="text-light/70 text-lg max-w-xl mt-6">
                <p>
                  Beyond direct funding, there are multiple ways to accelerate 
                  the Nebula mission. Whether through institutional alliances 
                  or human capital, your involvement is mission-critical.
                </p>
              </div>
            ),
          }}
          align="l"
          className="mx-0!"
        />
        <div className="space-y-4 p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl">
          <p className="text-light/50 font-bold italic">
            <strong className="text-accent uppercase tracking-widest text-xs block mb-1">Direct Uplink:</strong>
            {companyInfo.email.donate}
          </p>
          <div className="w-full h-px bg-white/5"></div>
          <p className="text-light/50 font-bold italic">
            <strong className="text-accent uppercase tracking-widest text-xs block mb-1">Comms Patch:</strong>
            (+91) {companyInfo.phone.primary.number}
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 md:gap-8 lg:order-1">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/5 rounded-[2rem] p-10! xl:p-12! hover:border-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all group"
          />
        ))}
      </div>
    </Container>
  );
}
