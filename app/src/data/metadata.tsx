const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5173";

export const metadata = {
  home: () => {
    return [
      {
        title:
          "Nebula Dynamics – Engineering the Future of Space Civilization",
      },
      {
        name: "description",
        content:
          "Nebula Dynamics is a global leader in space technology, specializing in satellite innovation, planetary defense, and sustainable space habitats. Join us as we pioneer the next frontier of human expansion.",
      },
      {
        name: "keywords",
        content:
          "Nebula Dynamics, SpaceTech, satellite innovation, planetary defense, space habitats, orbital cleanup, quantum communications, lunar mining, space exploration, aerospace engineering",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      { property: "og:title", content: "Nebula Dynamics" },
      {
        property: "og:description",
        content:
          "Nebula Dynamics is pioneering the next frontier through sustainable tech, orbital solutions, and visionary space engineering.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BASE_URL },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Nebula Dynamics" },
      {
        name: "twitter:description",
        content:
          "Engineering the future of space civilization with Nebula Dynamics. Explore our missions in orbital innovation and planetary defense.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  about: () => {
    return [
      {
        title:
          "About Us – Nebula Dynamics | Visionary Space Engineering",
      },
      {
        name: "description",
        content:
          "Nebula Dynamics is committed to establishing a sustainable presence in space. Learn about our galactic vision, orbital origin, and the expert mission crew driving our interstellar goals.",
      },
      {
        name: "keywords",
        content:
          "Nebula Dynamics, about us, space agency vision, orbital origin, mission crew, aerospace leaders, space technology company, galactic vision, interstellar engineering",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      { property: "og:title", content: "About Us – Nebula Dynamics" },
      {
        property: "og:description",
        content:
          "Discover the mission and crew behind Nebula Dynamics, a leader in sustainable space infrastructure and planetary innovation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BASE_URL + "/about" },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Us – Nebula Dynamics" },
      {
        name: "twitter:description",
        content:
          "Learn about Nebula Dynamics and our commitment to architectural excellence in the orbital realm.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  ourStory: () => {
    return [
      {
        title:
          "Orbital Origin – Nebula Dynamics | Our Journey to the Stars",
      },
      {
        name: "description",
        content:
          "Explore the orbital origin of Nebula Dynamics—from a visionary startup to a global leader in space innovation and planetary sustainability.",
      },
      {
        name: "keywords",
        content:
          "Nebula Dynamics story, space startup journey, aerospace history, orbital origin, space tech growth, founding of Nebula Dynamics, interstellar milestones",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Orbital Origin – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Tracing the journey of Nebula Dynamics as we build the infrastructure for humanity's future among the stars.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BASE_URL + "/about/our-story" },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Orbital Origin – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Explore the foundation and growth of Nebula Dynamics—an agency built on innovation and galactic responsibility.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  visionAndMission: () => {
    return [
      {
        title:
          "Galactic Vision – Nebula Dynamics | Our Commitment to the High Frontier",
      },
      {
        name: "description",
        content:
          "Discover the galactic vision and mission of Nebula Dynamics. We are dedicated to ensuring a secure and sustainable future through orbital cleanup, quantum research, and space habitation.",
      },
      {
        name: "keywords",
        content:
          "Nebula Dynamics vision, space mission statement, galactic goals, aerospace vision, sustainable space mission, planetary defense mission, space settlement vision",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Galactic Vision – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Learning about the mission and long-term vision of Nebula Dynamics as we work to secure humanity's place in the cosmos.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/about/vision-and-mission",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Galactic Vision – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Discover the guiding principles behind Nebula Dynamics and our purpose-driven approach to cosmic exploration.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  team: () => {
    return [
      {
        title:
          "Mission Crew – Nebula Dynamics | Experts Leading the Space Frontier",
      },
      {
        name: "description",
        content:
          "Meet the elite mission crew behind Nebula Dynamics. Our engineers, astrophysicists, and mission commanders work together to push the boundaries of space innovation.",
      },
      {
        name: "keywords",
        content:
          "mission crew, space engineers, aerospace leadership, astrophysicists, mission commanders, space tech team, Nebula Dynamics crew",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      { property: "og:title", content: "Mission Crew – Nebula Dynamics" },
      {
        property: "og:description",
        content:
          "Get to know the dedicated experts powering Nebula Dynamics' mission for cosmic expansion.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BASE_URL + "/team" },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Mission Crew – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Meet the committed team of changemakers working behind every mission at Nebula Dynamics.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  impact: () => {
    return [
      {
        title:
          "Deep Space Impact – Nebula Dynamics | Transforming the Reach of Humanity",
      },
      {
        name: "description",
        content:
          "Explore the deep space impact of Nebula Dynamics. From orbital debris removal to lunar sustainability, discover how our data-driven missions are securing the future.",
      },
      {
        name: "keywords",
        content:
          "Nebula Dynamics impact, space tech metrics, orbital cleanup success, aerospace achievements, lunar sustainability, satellite deployment impact",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Deep Space Impact – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "See the measurable results of Nebula Dynamics' missions and orbital contributions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BASE_URL + "/impact" },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Deep Space Impact – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Discover how Nebula Dynamics is transforming the cosmos through visionary planetary solutions.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  programs: () => {
    return [
      {
        title:
          "Missions & Solutions – Nebula Dynamics | Infrastructure for Tomorrow",
      },
      {
        name: "description",
        content:
          "Explore our specialized missions in orbital clean-up, satellite communications, lunar mining, and space habitats. Learn how Nebula Dynamics solutions are paving the way for cosmic expansion.",
      },
      {
        name: "keywords",
        content:
          "space missions, orbital solutions, satellite comms, quantum research, lunar mining, planetary defense, space habitats, Nebula Dynamics missions",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Missions & Solutions – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Discover the core missions designed by Nebula Dynamics to support celestial infrastructure and planetary security.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BASE_URL + "/programs" },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Missions & Solutions – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Explore the cutting-edge missions of Nebula Dynamics that support galactic growth and sustainability.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  legalAwareness: () => {
    return [
      {
        title:
          "Orbital Clean-up Mission – Nebula Dynamics | Securing Low Earth Orbit",
      },
      {
        name: "description",
        content:
          "The Orbital Clean-up mission focuses on debris removal and sustainable space traffic management. Securing the orbital pathways for future generations.",
      },
      {
        name: "keywords",
        content:
          "orbital clean-up, space debris removal, satellite recycling, space traffic management, sustainable orbit, Nebula Dynamics mission",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Orbital Clean-up – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Learn how Nebula Dynamics is securing the orbital frontier through advanced debris removal and sustainable practices.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/programs/orbital-cleanup",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Orbital Clean-up – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Nebula Dynamics is actively cleaning the skies to ensure safe passage for all future space missions.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  humanRightsAwareness: () => {
    return [
      {
        title:
          "Satellite Comms – Nebula Dynamics | Global Connectivity Through Orbit",
      },
      {
        name: "description",
        content:
          "Our Satellite Comms program provides low-latency, high-bandwidth connectivity across the globe, reaching the most remote corners of our planet.",
      },
      {
        name: "keywords",
        content:
          "satellite communications, global connectivity, orbital internet, satellite constellation, Nebula Dynamics comms",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Satellite Comms – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Enabling global communication through state-of-the-art satellite constellations.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/programs/satellite-comms",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Satellite Comms – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Connecting Earth with the stars through advanced orbital communication systems.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  womenEmpowerment: () => {
    return [
      {
        title:
          "Quantum Research – Nebula Dynamics | Processing at the Speed of Light",
      },
      {
        name: "description",
        content:
          "Nebula Dynamics' Quantum Research mission focuses on orbital quantum computing and encrypted communication protocols for secure interstellar data.",
      },
      {
        name: "keywords",
        content:
          "quantum research, orbital computing, quantum encryption, deep tech, interstellar data, Nebula Research",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Quantum Research – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Exploring the frontiers of quantum mechanics and orbital processing power.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/programs/quantum-research",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Quantum Research – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Nebula Dynamics is redefining processing power through orbital quantum innovation.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  youthForJustice: () => {
    return [
      {
        title:
          "Lunar Mining – Nebula Dynamics | Sustainably Sourcing the Cosmos",
      },
      {
        name: "description",
        content:
          "The Lunar Mining mission focuses on extracting Helium-3 and rare Earth elements from the lunar surface to fuel Earth's clean energy revolution.",
      },
      {
        name: "keywords",
        content:
          "lunar mining, helium-3, clean energy, space resources, sustainable mining, Nebula Moon Mission",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Lunar Mining – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Harnessing the resources of the moon to power a cleaner, brighter future for Earth.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/programs/lunar-mining",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Lunar Mining – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Nebula Dynamics is looking beyond the horizon for sustainable resource management.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  communityOutreach: () => {
    return [
      {
        title:
          "Planetary Defense – Nebula Dynamics | Protecting Oure Blue Oasis",
      },
      {
        name: "description",
        content:
          "Our Planetary Defense system identifies and mitigates impact risks from Near-Earth Objects (NEOs). Ensuring the safety of humanity from celestial threats.",
      },
      {
        name: "keywords",
        content:
          "planetary defense, NEO tracking, asteroid mitigation, space safety, Earth protection, planetary shield",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Planetary Defense – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Protecting Earth from cosmic threats through advanced tracking and interception technology.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/programs/planetary-defense",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Planetary Defense – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Nebula Dynamics stands as a sentinel for Earth, monitoring the depths of space for potential hazards.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  legalAidAndAdvocacy: () => {
    return [
      {
        title:
          "Space Habitats – Nebula Dynamics | Living Beyond the Atmosphere",
      },
      {
        name: "description",
        content:
          "Nebula Dynamics is designing the next generation of space habitats. From orbital stations to lunar bases, we architect the environments for human life in the cosmos.",
      },
      {
        name: "keywords",
        content:
          "space habitats, orbital stations, lunar bases, space architecture, cosmic living, interstellar housing",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Space Habitats – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Designing the living spaces for humanity's future in the stars.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/programs/space-habitats",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Space Habitats – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Crafting the future of human expansion through advanced space habitat design.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  volunteer: () => {
    return [
      {
        title:
          "Join the Crew – Nebula Dynamics | Launch Your Career in the Cosmos",
      },
      {
        name: "description",
        content:
          "Be a part of history. Join Nebula Dynamics' mission crew and contribute to groundbreaking space tech, orbital engineering, and cosmic sustainability.",
      },
      {
        name: "keywords",
        content:
          "Join Nebula Dynamics, space careers, aerospace jobs, work in space tech, mission crew application, space engineer careers",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Join the Crew – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Launch your professional journey with Nebula Dynamics and help shape the future of space exploration.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/get-involved/join-crew",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Join the Crew – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Mission access: Join Nebula Dynamics and contribute to the next giant leap for mankind.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  partnerWithUs: () => {
    return [
      {
        title:
          "Launchpad Partners – Nebula Dynamics | Collaborative Frontiers",
      },
      {
        name: "description",
        content:
          "Collaborate with Nebula Dynamics for B2B space missions, orbital deployments, and aerospace innovation. Join our global launchpad partner network.",
      },
      {
        name: "keywords",
        content:
          "aerospace partnerships, B2B space missions, Launchpad Partners, orbital deployments, space tech collaboration",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Launchpad Partners – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Partner with Nebula Dynamics to scale your orbital operations and aerospace innovations.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/get-involved/partner-with-us",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Launchpad Partners – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Explore cosmic partnership opportunities with Nebula Dynamics and accelerate your reach into the stars.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  internship: () => {
    return [
      {
        title:
          "Cadet Program – Nebula Dynamics | The Next Generation of Aerospace Leaders",
      },
      {
        name: "description",
        content:
          "Apply for the Nebula Dynamics Cadet Program. Gain orbital experience in aerospace engineering, astrophysics, and mission control protocols.",
      },
      {
        name: "keywords",
        content:
          "aerospace internship, space cadet program, mission control internship, Nebula internship, aerospace student programs",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Cadet Program – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Join the elite Nebula Dynamics Cadet Program and start your journey among the stars.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/get-involved/cadet-program",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Cadet Program – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Launch your career with the Nebula Dynamics Cadet Program—hands-on experience at the edge of the atmosphere.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
  csrCollaboration: () => {
    return [
      {
        title:
          "Astra Ethics – Nebula Dynamics | Responsible Space Innovation",
      },
      {
        name: "description",
        content:
          "Our Astra Ethics mission ensures that space exploration remains equitable and sustainable for all. Committed to celestial responsibility.",
      },
      {
        name: "keywords",
        content:
          "space ethics, sustainable space, Astra Ethics, corporate responsibility, celestial sustainability",
      },
      { name: "author", content: "Nebula Dynamics Corp." },

      // Open Graph
      {
        property: "og:title",
        content: "Astra Ethics – Nebula Dynamics",
      },
      {
        property: "og:description",
        content:
          "Leading the way for ethical and sustainable exploration of the cosmos.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: BASE_URL + "/get-involved/astra-ethics",
      },
      { property: "og:image", content: BASE_URL + "/og/og-image.jpg" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Astra Ethics – Nebula Dynamics",
      },
      {
        name: "twitter:description",
        content:
          "Committed to the ethical stewardship of our solar system and beyond.",
      },
      { name: "twitter:image", content: BASE_URL + "/og/og-image.jpg" },
    ];
  },
}