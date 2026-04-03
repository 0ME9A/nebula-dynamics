import { companyInfo, mainNavLinks, socialMedia } from "../data/siteData";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RiArrowDownSFill } from "react-icons/ri";
import { Link, useLocation } from "react-router";
import { AiFillHome } from "react-icons/ai";
import { HiMenuAlt3 } from "react-icons/hi";
import { FaPhoneAlt } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { getSMI } from "../utils/getIcon";
import { SiGmail } from "react-icons/si";
import { useGSAP } from "@gsap/react";
import ButtonLink from "./Extended/ButtonLink";
import MobileMenu from "./MobileNav";
import Container from "./Container";
import Divider from "./Divider";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function Nav() {
  const [isMenu, setMenu] = useState(false);
  const path = useLocation();
  const navRef = useRef(null);

  useGSAP(
    (context) => {
      const nav = navRef.current;
      if (!nav) return;

      // Entrance animation
      gsap.fromTo(
        nav,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
      );

      // Scroll-triggered blur background
      gsap.to(nav, {
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255,255,255,0.3)",
        borderColor: "rgba(0,0,0,0.2)",
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top+=10",
          end: "+=200",
          scrub: true,
        },
      });
    },
    { scope: navRef }
  );

  useEffect(() => {
    setMenu(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = isMenu ? "hidden" : "auto";
  }, [isMenu]);

  return (
    <>
      <div
        ref={navRef}
        className="sticky top-0 z-40 border-b border-white/5 bg-[#050B15]/80 backdrop-blur-xl group transition-all duration-300"
      >
        <div className="bg-accent/10 border-b border-white/5 text-[10px] sm:text-xs">
          <Container className="py-2! flex items-center justify-between space-y-0! gap-4">
            <p className="uppercase tracking-[0.2em] font-bold text-accent animate-pulse">
              [ Mission Status: Active // Vector: Interstellar ]
            </p>
            <div className="flex items-center gap-6">
              <a
                href={`mailto:${companyInfo.email.primary}`}
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <SiGmail className="text-accent lg:text-sm" />
                <span className="hidden md:block opacity-70">
                  {companyInfo.email.primary}
                </span>
              </a>
              <a
                href={`tel:${companyInfo.phone.primary.code}${companyInfo.phone.primary.number}`}
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <FaPhoneAlt className="text-accent lg:text-sm" />
                <span className="hidden md:block opacity-70">
                  {companyInfo.phone.primary.code}{" "}
                  {companyInfo.phone.primary.number}
                </span>
              </a>
            </div>
          </Container>
        </div>
        
        <Container
          as={"div"}
          className="flex items-center justify-between space-y-0! py-4!"
        >
          <Link
            to={"/"}
            className="flex items-center gap-3 group"
          >
            <div className="size-10 bg-accent rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform">
              <span className="text-white font-black text-xl tracking-tighter">ND</span>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-xl font-black tracking-tighter text-white uppercase italic">
                Nebula
              </span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-accent uppercase text-right">
                Dynamics
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-8">
              {mainNavLinks.slice(1).map(
                (item) =>
                  item.label.toLowerCase() !== "donate" && (
                    <div
                      key={item.id}
                      className="group relative py-2"
                    >
                      <Link
                        to={item.href}
                        className={`text-sm font-bold uppercase tracking-widest transition-all hover:text-accent flex items-center gap-1 ${
                          path.pathname.startsWith(item.href)
                            ? "text-accent"
                            : "text-light/70"
                        }`}
                      >
                        {item.label}
                        {item.subLinks && (
                          <RiArrowDownSFill className="group-hover:rotate-180 transition-transform" />
                        )}
                      </Link>
                      {item.subLinks && (
                        <div className="absolute top-full left-0 mt-2 min-w-[240px] bg-[#0A1221] border border-white/5 rounded-xl shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                          {item.subLinks.map((subItem) => (
                            <Link
                              key={subItem.id}
                              to={subItem.href}
                              className="block px-4 py-3 text-xs font-bold uppercase tracking-wider text-light/50 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
              )}
            </nav>
            <div className="h-6 w-px bg-white/10 mx-2"></div>
            <ButtonLink 
              to={"/donate"} 
              className="text-xs tracking-widest uppercase py-3! px-6! rounded-lg" 
              variant="fill"
            >
              Invest in Mission
            </ButtonLink>
          </div>

          <div className="lg:hidden">
            <button
              aria-label="Menu toggle"
              type="button"
              className="text-3xl text-white p-2 bg-white/5 rounded-lg border border-white/10"
              onClick={() => setMenu((prev) => !prev)}
            >
              {isMenu ? <IoClose /> : <HiMenuAlt3 />}
            </button>
          </div>
        </Container>
      </div>

      {/* mobile/tab menubar */}
      <MobileMenu isMenu={isMenu} setIsMenu={setMenu} />
    </>
  );
}
