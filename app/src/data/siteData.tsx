import type { TCompanyInfo, TFooterLink, TLink } from "../ts";

export const mainNavLinks = [
  { id: "home", href: "/", label: "Home" },
  {
    id: "about",
    href: "/about",
    label: "About Us",
    subLinks: [
      { id: "orbital-origin", href: "/about/our-story", label: "Orbital Origin" },
      {
        id: "galactic-vision",
        href: "/about/vision-and-mission",
        label: "Galactic Vision",
      },
      { id: "mission-crew", href: "/team", label: "Mission Crew" },
      { id: "deep-space-impact", href: "/impact", label: "Impact" },
    ],
  },
  {
    id: "solutions",
    href: "/programs",
    label: "Solutions",
    subLinks: [
      {
        id: "orbital-cleanup",
        href: "/programs/legal-awareness",
        label: "Orbital Clean-up",
      },
      {
        id: "satellite-comms",
        href: "/programs/human-rights-awareness",
        label: "Satellite Comms",
      },
      {
        id: "quantum-research",
        href: "/programs/women-empowerment",
        label: "Quantum Research",
      },
      {
        id: "lunar-mining",
        href: "/programs/youth-for-justice",
        label: "Lunar Mining",
      },
      {
        id: "planetary-defense",
        href: "/programs/community-outreach",
        label: "Planetary Defense",
      },
      {
        id: "space-habitats",
        href: "/programs/legal-aid-and-advocacy",
        label: "Space Habitats",
      },
    ],
  },
  {
    id: "mission-access",
    href: "/get-involved",
    label: "Mission Access",
    subLinks: [
      { id: "join-crew", href: "/get-involved/volunteer", label: "Join the Crew" },
      {
        id: "launchpad-partners",
        href: "/get-involved/partner-with-us",
        label: "Launchpad Partners",
      },
      {
        id: "cadet-program",
        href: "/get-involved/internship",
        label: "Cadet Program"
      },
      {
        id: "astra-ethics",
        href: "/get-involved/csr-collaboration",
        label: "Astra Ethics",
      },
    ],
  },
  { id: "stellar-news", href: "/updates", label: "Stellar News" },
  { id: "invest", href: "/donate", label: "Invest" },
  { id: "mission-control", href: "/contact", label: "Mission Control" },
];

export const footerSitemap: TFooterLink[] = [
  {
    id: "quick-links",
    title: "Quick Links",
    links: [
      { id: "q1", label: "Home", href: "/", external: false },
      { id: "q2", label: "About Us", href: "/about", external: false },
      { id: "q3", label: "Solutions", href: "/programs", external: false },
      { id: "q4", label: "Impact", href: "/impact", external: false },
      { id: "q5", label: "Stellar News", href: "/updates", external: false },
      { id: "q6", label: "Mission Crew", href: "/team", external: false },
      { id: "q7", label: "Mission Control", href: "/contact", external: false },
    ],
  },
  {
    id: "mission-sectors",
    title: "Mission Sectors",
    links: [
      {
        id: "f1",
        href: "/programs/legal-awareness",
        label: "Orbital Clean-up",
        external: false,
      },
      {
        id: "f2",
        label: "Satellite Comms",
        href: "/programs/human-rights-awareness",
        external: false,
      },
      {
        id: "f3",
        label: "Quantum Research",
        href: "/programs/women-empowerment",
        external: false,
      },
      {
        id: "f4",
        label: "Lunar Mining",
        href: "/programs/youth-for-justice",
        external: false,
      },
      {
        id: "f5",
        label: "Planetary Defense",
        href: "/programs/community-outreach",
        external: false,
      },
      {
        id: "f6",
        label: "Space Habitats",
        href: "/programs/legal-aid-and-advocacy",
        external: false,
      },
    ],
  },
  {
    id: "get-involved",
    title: "Mission Access",
    links: [
      { id: "g1", label: "Invest Now", href: "/donate", external: false },
      {
        id: "g2",
        label: "Launchpad Partners",
        href: "/get-involved/partner-with-us",
        external: false,
      },
      {
        id: "g3",
        label: "Join the Crew",
        href: "/get-involved/volunteer",
        external: false,
      },
      {
        id: "g4",
        label: "Cadet Program",
        href: "/get-involved/internship",
        external: false,
      },
      {
        id: "g5",
        label: "Astra Ethics",
        href: "/get-involved/csr-collaboration",
        external: false,
      },
    ],
  },
  {
    id: "legal",
    title: "Protocols",
    links: [
      {
        id: "l1",
        label: "Privacy Protocol",
        href: "/privacy-policy",
        external: false,
      },
      {
        id: "l2",
        label: "Terms of Engagement",
        href: "/terms-of-use",
        external: false,
      },
      {
        id: "l3",
        label: "Refund Policy",
        href: "/refund-and-cancellation-policy",
        external: false,
      },
      { id: "l4", label: "Disclaimer", href: "/disclaimer", external: false },
      { id: "l5", label: "sitemap", href: "/sitemap.xml", external: true },
    ],
  },
];

export const socialMedia: TLink[] = [
  {
    id: "soc_01",
    label: "X (Twitter)",
    href: "https://x.com",
    external: true,
  },
  {
    id: "soc_02",
    label: "Linkedin",
    href: "https://www.linkedin.com",
    external: true,
  },
  {
    id: "soc_03",
    label: "Instagram",
    href: "https://www.instagram.com",
    external: true,
  },
  {
    id: "soc_04",
    label: "Facebook",
    href: "https://www.facebook.com",
    external: true,
  },
  {
    id: "soc_05",
    label: "Youtube",
    href: "https://www.youtube.com",
    external: true,
  },
];

// Company info
export const companyInfo: TCompanyInfo = {
  name: "Nebula Dynamics",
  fullName: "Nebula Dynamics Corp.",
  website: "www.nebuladynamics.space",
  about:
    "Pioneering the next frontier of human civilization through sustainable space technology, satellite innovation, and planetary defense systems.",
  address: {
    headOffice: {
      building: "Orbital Tower One",
      near: "Silicon Valley East",
      pinCode: "94043",
      city: "Mountain View",
      state: "California",
      country: "USA",
      fullAddress:
        "Orbital Tower One, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA",
      googleMap:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.628236528822!2d-122.0837392!3d37.4219999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fbba030ca8e07%3A0xa0f99f36f3333333!2sGoogleplex!5e0!3m2!1sen!2sus!4v1712123456789!5m2!1sen!2sus",
    },
  },
  phone: {
    primary: {
      code: "+1",
      number: "888-NEBULA-0",
    },
  },
  email: {
    primary: "mission@nebuladynamics.space",
    volunteer: "crew@nebuladynamics.space",
    partner: "launchpad@nebuladynamics.space",
    donate: "invest@nebuladynamics.space",
    csr: "ethics@nebuladynamics.space",
    privacy: "protocols@nebuladynamics.space",
    legal: "legal@nebuladynamics.space",
    accounts: "funding@nebuladynamics.space",
  },
  officeTime: {
    time: {
      open: ["08:00 AM", "08:00 PM"],
      close: ["08:00 PM", "08:00 AM"],
    },
    day: {
      open: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      close: ["Sunday"],
    },
  },
  fcra: "SPACE-X-001",
  cin: "ND-O1-2026-SPC",
  copyRights: "© 2024 – 2026 Nebula Dynamics Corp. | All Cosmic Rights Reserved.",
};
