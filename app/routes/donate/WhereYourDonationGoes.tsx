import { useState } from "react";
import CustomDonationCard from "~/src/components/cards/CustomDonationCard";
import DonationCard from "~/src/components/cards/DonationCard";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";
import Divider from "~/src/components/Divider";

const data = [
  {
    id: "a1",
    support: { min: 500, max: 2499 },
    utilization: "Maintains orbital sensors for real-time debris tracking",
  },
  {
    id: "a2",
    support: { min: 2500, max: 9999 },
    utilization: "Funds 50+ hours of high-altitude cadet simulations",
  },
  {
    id: "a3",
    support: { min: 10000, max: 49999 },
    utilization: "Secures quantum-link uptime for lunar communication nodes",
  },
  {
    id: "a4",
    support: { min: 50000, max: 100000 },
    utilization: "Powers the 'Magnetar' drone for a full debris recovery cycle",
  },
];

export default function WhereYourDonationGoes() {
  const [supportAmount, setSupportAmount] = useState(15000);
  const [supportAmountCustom, setSupportAmountCustom] = useState(500);
  const maxAmount = 100000;

  const getProgress = () => (supportAmount / maxAmount) * 100;

  return (
    <Container id="funding-section" className="py-24! lg:py-32! scroll-mt-32">
      <SectionHeader
        title={{ 
          content: "Resource Allocation",
          className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
        }}
        desc={{
          content: (
            <div className="text-light/70 text-lg max-w-3xl mt-6">
              <p>
                Every unit of capital results in measurable mission outputs. 
                Adjust the sliding scale to see how your investment is deployed 
                across our orbital and terrestrial infrastructure.
              </p>
            </div>
          ),
        }}
        align="l"
        className="mx-0!"
      />

      <div className="mt-16 mb-12 p-10 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-xl">
        <div className="flex justify-between mb-6 text-sm font-black uppercase tracking-[0.2em] text-light/40">
          <span>Min // ₹500</span>
          <span className="text-accent text-3xl italic tracking-tighter">
            ₹{supportAmount.toLocaleString()}
          </span>
          <span>Max // ₹100,000</span>
        </div>

        <div
          className="relative h-4 w-full bg-white/10 rounded-full cursor-pointer overflow-hidden border border-white/10"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pos = e.clientX - rect.left;
            const newValue = Math.round((pos / rect.width) * maxAmount);
            setSupportAmount(Math.max(500, newValue));
          }}
        >
          <div
            className="absolute top-0 left-0 h-full bg-accent rounded-full transition-all duration-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
            style={{ width: `${getProgress()}%` }}
          />
        </div>

        <div className="text-[10px] text-accent font-black uppercase tracking-[0.3em] mt-6 text-center animate-pulse">
           Adjust scale to view telemetry impact
        </div>
      </div>

      <div className="space-y-4">
        {data.map((item) => {
          const isActive =
            supportAmount >= item.support.min &&
            supportAmount <= item.support.max;
          return (
            <DonationCard
              key={item.id}
              data={item}
              isActive={isActive}
              supportAmount={supportAmount}
            />
          );
        })}
      </div>

      <div className="mt-8">
        <CustomDonationCard
          supportAmountCustom={supportAmountCustom}
          setSupportAmountCustom={setSupportAmountCustom}
        />
      </div>

      <Divider className="opacity-10 py-16!" />
      
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h3 className="text-4xl font-black font-title italic text-white uppercase tracking-tighter">
            Secure Data Ingress
          </h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-4 text-light/60 font-bold italic">
              <span className="text-accent text-xl">🛡️</span> Secure payment gateways (Razorpay & Stripe)
            </li>
            <li className="flex items-center gap-4 text-light/60 font-bold italic">
              <span className="text-accent text-xl">🔐</span> 256-bit AES Encryption for all transfers
            </li>
            <li className="flex items-center gap-4 text-light/60 font-bold italic">
              <span className="text-accent text-xl">📜</span> Immutable funding logs generated instantly
            </li>
            <li className="flex items-center gap-4 text-light/60 font-bold italic">
              <span className="text-accent text-xl">⚖️</span> External audit compliance (ISO-9001/Space-X Standards)
            </li>
          </ul>
        </div>
        <div className="p-8 bg-accent/5 border border-accent/20 rounded-[2.5rem] relative overflow-hidden group">
          <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <p className="text-light/70 italic leading-relaxed relative z-10">
            All mission funds are managed with 100% transparency. We provide 
            quarterly resource utilization telemetries to all funding 
            cadets, ensuring that every credit spent moves the mission 
            timeline forward.
          </p>
        </div>
      </div>
    </Container>
  );
}
