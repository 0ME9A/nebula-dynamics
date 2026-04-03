import type { TTeams } from "../ts";

export const teamData: TTeams[] = [
  {
    id: "mission-command",
    heading: "Mission Command",
    members: [
      {
        id: "b1",
        img: {
          src: "/images/team/aris.webp",
          alt: "Major Dr. Aris Thorne",
        },
        name: "Major Dr. Aris Thorne",
        role: "CEO & Chief Mission Commander",
        about:
          "A former orbital commander and aerospace engineer, Dr. Thorne founded Nebula Dynamics with the vision of making humanity a multi-planetary species. His leadership in deep-space logistics and propulsion systems has set new industry standards.",
        location: "Orbital Tower One",
        team: "mission-command",
        follow: [],
      },
      {
        id: "b2",
        img: {
          src: "/images/team/eliana.webp",
          alt: "Dr. Eliana Vance",
        },
        name: "Dr. Eliana Vance",
        role: "Chief Science Officer",
        about:
          "Dr. Vance is a pioneer in quantum entanglement and interstellar physics. She leads our Quantum Research division, focusing on unhackable orbital data networks and faster-than-light communication protocols.",
        location: "Quantum Lab 7",
        team: "mission-command",
        follow: [],
      },
      {
        id: "b3",
        img: {
          src: "/images/team/jaxen.webp",
          alt: "Captain Jaxen Kael",
        },
        name: "Captain Jaxen Kael",
        role: "Head of Orbital Operations",
        about:
          "With over 5,000 hours of extra-vehicular activity, Captain Kael oversees all satellite deployments and orbital cleanup missions. He ensures the safety and precision of every launch window.",
        location: "Low Earth Orbit",
        team: "mission-command",
        follow: [],
      },
    ],
  },

  {
    id: "technical-crew",
    heading: "Technical Crew",
    members: [
      {
        id: "c1",
        img: {
          src: "/images/team/sela.webp",
          alt: "Sela Nova",
        },
        name: "Sela Nova",
        role: "Lead Systems Architect (Space Habitats)",
        about:
          "Sela specializes in extreme-environment architecture. She is the lead designer of our 'Astra' modular habitats, currently being tested for long-term lunar habitation.",
        location: "Moon Base Alpha",
        team: "technical-crew",
        follow: [],
      },
      {
        id: "c2",
        img: {
          src: "/images/team/kaelen.webp",
          alt: "Kaelen Voss",
        },
        name: "Kaelen Voss",
        role: "Director of Planetary Defense",
        about:
          "Kaelen oversees our Near-Earth Object tracking grid. His team developed the 'Aegis' intercept protocol, designed to protect Earth from potential celestial impacts.",
        location: "Sentinel Station",
        team: "technical-crew",
        follow: [],
      },
      {
        id: "c3",
        img: {
          src: "/images/team/lyra.webp",
          alt: "Lyra Belacqua",
        },
        name: "Lyra Belacqua",
        role: "Chief of Stellar Outreach",
        about:
          "Lyra manages our global communications and public relations. She ensures that the mission of Nebula Dynamics inspires the next generation of explorers and maintains transparent relations with planetary stakeholders.",
        location: "Silicon Valley East",
        team: "technical-crew",
        follow: [],
      },
    ],
  },
];
