import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const defaultKeywords = [
  "Mission",
  "Orbital",
  "Quantum",
  "Interstellar",
  "Satellite",
  "Research",
  "Infrastructure",
  "Expansion",
  "Defense",
  "Exploration",
  "Engineering",
  "Innovation",
  "Prosperity",
  "Security",
  "Frontier",
  "Habitat",
  "Logistics",
  "Energy",
  "Compliance",
  "Ethics",
];

type TProps = {
  customKeywords?: string[];
  className?: string;
};

export default function MovingKeywords({ customKeywords, className }: TProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  const keywords = customKeywords || defaultKeywords;

  useGSAP(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const totalWidth = marquee.scrollWidth / 2; // Half since we’ll duplicate content
    const duration = 30; // adjust for speed (larger = slower)

    const tween = gsap.to(marquee, {
      x: -totalWidth,
      duration,
      ease: "none",
      repeat: -1,
    });

    return () => tween.kill(); // Cleanup on unmount
  }, []);

  // Duplicate content for seamless looping
  return (
    <div
      className={`bg-white text-dark/20 py-8 overflow-hidden ${className || ""}`}
    >
      <div
        ref={marqueeRef}
        className="flex gap-16 lg:gap-32 whitespace-nowrap text-3xl md:text-4xl lg:text-5xl font-title font-bold uppercase"
      >
        {[...keywords, ...keywords].map((item, index) => (
          <span key={index} className="text-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
