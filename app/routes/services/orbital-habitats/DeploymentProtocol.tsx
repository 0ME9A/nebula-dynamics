import { FaRocket, FaCheckDouble } from "react-icons/fa6";
import { FaCogs } from "react-icons/fa";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "h1",
    title: "Modular Integration",
    desc: "Autonomous docking and structural fusion of orbital modules with the central hub.",
    icon: <FaRocket />,
  },
  {
    id: "h2",
    title: "System Calibration",
    desc: "Rigorous testing and balancing of life support, power, and thermal management systems.",
    icon: <FaCogs />,
  },
  {
    id: "h3",
    title: "Active Sustainment",
    desc: "Transitioning to closed-loop operations and onboarding the primary mission crew.",
    icon: <FaCheckDouble />,
  },
];

export default function DeploymentProtocol() {
  return (
    <div className="bg-accent-dark/20">
      <Container id="protocol">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <SectionHeader
            title={{
              content: "Assembly & Deployment",
            }}
            desc={{
              content: (
                <p className="text-light/50">
                  Our habitat deployment model is built on precise, multi-phase
                  integration cycles. By utilizing autonomous robotics and
                  real-time telemetry, we ensure that every expansion phase is
                  secure, verified, and ready for habitation.
                </p>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <h3 className="italic font-title text-accent max-w-sm lg:ml-auto">
            We follow a verified 3-phase protocol for modular station expansion.
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {data.map((item) => (
            <IconCard_v2 key={item.id} data={item} />
          ))}
        </div>
      </Container>
    </div>
  );
}
