import { mainNavLinks, socialMedia } from "~/src/data/siteData";
import { Link, useLocation } from "react-router";
import { useEffect, useRef } from "react";
import { getSMI } from "~/src/utils";
import ButtonLink from "./Extended/ButtonLink";
import ImageCard from "./cards/ImageCard";
import Container from "./Container";

type TProps = {
  isMenu: boolean;
  setIsMenu: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function MobileMenu({ isMenu, setIsMenu }: TProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const path = useLocation();

  useEffect(() => {
    document.body.style.overflow = isMenu ? "hidden" : "auto";
  }, [isMenu]);

  useEffect(() => {
    if (isMenu && menuRef.current) {
      menuRef.current.focus();
    }
  }, [isMenu]);

  return (
    <>
      {isMenu && (
        <div
          onClick={() => setIsMenu(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-20 md:hidden transition-opacity duration-300"
        ></div>
      )}

      <Container
        as="div"
        ref={menuRef}
        tabIndex={0}
        aria-hidden={!isMenu}
        role="dialog"
        aria-label="Mobile Navigation Menu"
        className={`
          fixed left-0 top-0 w-full bg-[#050B15]/95 border-b-8 border-accent
          backdrop-blur-2xl md:hidden z-20 px-4 pt-32! pb-12 flex flex-col 
          justify-between h-fit transition-all duration-500 max-h-dvh overflow-auto
          ${isMenu ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
        `}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-accent to-transparent"></div>
        
        <nav aria-label="Mobile Navigation" className="space-y-6 w-full">
          <Link
            to="/"
            onClick={() => setIsMenu(false)}
            className={`block text-2xl font-black uppercase tracking-tighter duration-300 hover:text-accent 
            ${path.pathname === "/" ? "text-accent" : "text-white"}`}
          >
            Missions
          </Link>

          {mainNavLinks.slice(1).map((item) => (
            <Link
              key={item.id}
              to={item.href}
              onClick={() => setIsMenu(false)}
              className={`block text-2xl font-black uppercase tracking-tighter duration-300 hover:text-accent 
              ${path.pathname.startsWith(item.href) ? "text-accent" : "text-white/70"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-12">
          <div className="p-px bg-linear-to-br from-white/20 to-transparent rounded-2xl overflow-hidden">
            <div className="bg-[#0A1221] p-6 rounded-[calc(1rem-1px)]">
              <h3 className="text-xl font-black tracking-tighter text-white uppercase italic mb-2">
                Nebula <span className="text-accent">Dynamics</span>
              </h3>
              <p className="text-sm text-light/50 font-medium mb-6">
                Engineering the Future of Human Expansion.
              </p>
              <ButtonLink
                to="/donate"
                onClick={() => setIsMenu(false)}
                className="w-full text-center py-4! text-xs font-bold uppercase tracking-widest"
                variant="fill"
              >
                Invest in Mission
              </ButtonLink>
            </div>
          </div>
        </div>

        <ul className="flex items-center gap-6 mt-12 mb-4">
          {socialMedia.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-light/50 hover:text-accent duration-300 transform hover:scale-110 block"
                aria-label={item.label}
              >
                <span className="text-2xl">
                  {getSMI(item.label)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
