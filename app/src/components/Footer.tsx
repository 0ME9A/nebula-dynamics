import { companyInfo, footerSitemap, socialMedia } from "../data/siteData";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { getSMI } from "../utils/getIcon";
import { SiGmail } from "react-icons/si";
import { Link } from "react-router";
import NewsletterSubscribeForm from "./NewsletterSubscribeForm";
import Container from "./Container";
import Divider from "./Divider";

export default function Footer() {
  return (
    <footer className="bg-[#050B15] overflow-hidden text-light border-t border-white/5 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-cyan-500/50 to-transparent shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
      
      <Container children={undefined} className="pb-0!" />
      <Container
        className="grid lg:grid-cols-2 items-center space-y-0! gap-8 py-12"
        aria-labelledby="nebula-info"
      >
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="size-12 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <span className="text-white font-black text-2xl tracking-tighter">ND</span>
            </div>
            <h2 className="text-2xl font-black tracking-tighter text-white uppercase italic">
              Nebula <span className="text-accent">Dynamics</span>
            </h2>
          </div>
          <div className="space-y-4">
            <p className="sm:text-2xl font-title font-bold text-white italic">
              Engineering the Future of Human Expansion.
            </p>
            <p className="max-w-lg text-sm sm:text-base text-light/60 leading-relaxed">
              Pioneering the next frontier through orbital defense, quantum 
              innovation, and multi-planetary logistics. Securing the high 
              frontier for the next generation.
            </p>
          </div>
          <ul className="flex items-center gap-3">
            {socialMedia.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="text-white bg-white/5 size-10 flex items-center justify-center duration-300 border border-white/10 rounded-lg hover:border-accent hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:text-accent group"
                >
                  <span className="group-hover:scale-110 transition-transform">
                    {getSMI(item.label)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="max-w-lg lg:justify-self-end w-full">
          <div className="p-1 bg-linear-to-br from-white/10 to-transparent rounded-2xl">
            <div className="bg-[#0A1221] p-8 rounded-[calc(1rem-1px)]">
              <NewsletterSubscribeForm />
            </div>
          </div>
        </div>
      </Container>

      <Divider className="border-white/5" />

      <Container
        className="grid sm:grid-cols-2 lg:grid-cols-5 gap-12 py-16 space-y-0!"
        aria-labelledby="footer-sitemap"
      >
        {footerSitemap.slice(0, 3).map((item) => (
          <div key={item.id}>
            <h3 className="font-title text-white font-bold uppercase tracking-widest text-xs mb-6 opacity-50">
              {item.title}
            </h3>
            <nav
              aria-label={`${item.title} nav`}
              className="text-sm space-y-4"
            >
              {item.links.map((footerLink) => (
                <Link
                  key={footerLink.id}
                  to={footerLink.href}
                  className="w-fit text-light/70 duration-300 hover:text-accent transition-colors flex items-center gap-2 group"
                >
                  <span className="w-0 h-px bg-accent group-hover:w-3 transition-all duration-300"></span>
                  {footerLink.label}
                </Link>
              ))}
            </nav>
          </div>
        ))}
        
        <address className="not-italic lg:col-span-2">
          <h3 className="font-title text-white font-bold uppercase tracking-widest text-xs mb-6 opacity-50">
            Sector Coordinates
          </h3>
          <div className="text-sm space-y-4 [&_a]:flex [&_a]:gap-3">
            <a
              href={`tel:${companyInfo.phone.primary.code + companyInfo.phone.primary.number}`}
              className="text-light/70 hover:text-accent transition-colors"
            >
              <FaPhoneAlt className="shrink-0 mt-0.5" />
              <span>
                ({companyInfo.phone.primary.code}) {companyInfo.phone.primary.number}
              </span>
            </a>
            <a
              href={`mailto:${companyInfo.email.primary}`}
              className="text-light/70 hover:text-accent transition-colors"
            >
              <SiGmail className="shrink-0 mt-0.5" />
              {companyInfo.email.primary}
            </a>
            <div className="flex gap-3 text-light/70">
              <FaLocationDot className="shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {companyInfo.address.headOffice.fullAddress}
              </p>
            </div>
          </div>
        </address>
      </Container>

      <div className="bg-black/40 py-8 border-t border-white/5">
        <Container
          className="flex flex-col md:flex-row items-center space-y-0! justify-between gap-6"
          aria-labelledby="footer-legal"
        >
          <div className="text-sm text-light/40 font-medium">
            {companyInfo.copyRights}
          </div>
          <div className="flex gap-8 flex-wrap items-center justify-center">
            {footerSitemap.at(-1)?.links.map((item) =>
              item.external ? (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-widest text-light/40 hover:text-accent transition-colors"
                >
                  Sitemap
                </a>
              ) : (
                <Link
                  key={item.id}
                  to={item.href}
                  className="text-xs font-bold uppercase tracking-widest text-light/40 hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </Container>
      </div>
    </footer>
  );
}
