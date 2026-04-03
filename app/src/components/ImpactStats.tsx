import type { TImpactStats } from "../ts";
import { impactStatsDefault } from "../data/impactStats";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

gsap.registerPlugin(ScrollTrigger);

type TProps = {
  data?: TImpactStats[];
  animate?: { className?: string };
  noAnimate?: { className?: string };
  className?: string;
};

export default function ImpactStats({
  data = [],
  animate,
  noAnimate,
  className,
}: TProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const impactData = data.length ? data : impactStatsDefault;

  const animatedItems = impactData.filter((item) => item.animate);
  const staticItems = impactData.filter((item) => !item.animate);

  useEffect(() => {
    if (!containerRef.current) return;

    const stats = containerRef.current.querySelectorAll("[data-value]");

    stats.forEach((stat) => {
      const endVal = parseFloat(stat.getAttribute("data-value") || "0");
      const obj = { val: 0 };

      gsap.to(obj, {
        val: endVal,
        duration: 1.8,
        ease: "power1.out",
        scrollTrigger: {
          trigger: stat,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          stat.textContent = Math.floor(obj.val).toString();
        },
      });
    });
  }, [impactData]);

  return (
    <div className={`p-4 ${className || ""}`}>
      {animatedItems.length > 0 && (
        <div
          ref={containerRef}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center ${animate?.className || ""}`}
        >
          {animatedItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center p-6 space-y-3"
            >
              <span className="text-2xl size-12 flex items-center justify-center border border-primary bg-primary-dark/60 text-primary rounded-full">
                {item.icon}
              </span>

              <p className="text-4xl lg:text-5xl font-bold font-title text-black">
                <span data-value={item.value}>0</span>
                <span className="text-primary">{item.wrapper.r}</span>
              </p>

              <p className="text-sm font-semibold">{item.label}</p>
              <p className="text-sm opacity-80">{item.desc}</p>
            </div>
          ))}
        </div>
      )}

      {staticItems.length > 0 && (
        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center mt-4 ${noAnimate?.className || ""}`}
        >
          {staticItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center p-6 space-y-3"
            >
              <span className="text-3xl size-16 flex items-center justify-center border border-accent bg-accent-dark text-accent rounded-full">
                {item.icon}
              </span>

              <p className="text-2xl lg:text-3xl font-title font-bold">
                {item.label}
              </p>
              <p className="text-sm opacity-80">{item.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
