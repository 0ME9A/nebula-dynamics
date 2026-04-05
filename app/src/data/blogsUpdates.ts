import type { TBlog, TBlogMeta, TEventMeta, TOngoingProjectsMeta } from "../ts";

export const blogUpdatesMeta: TBlogMeta[] = [
  {
    id: "u1",
    title: "Orbital Cleanup: Clearing the Path for Lunar Logistics (Oct 2025)",
    excerpt:
      "Nebula Dynamics successfully completed the first phase of the 'Kessler Shield' initiative. Over 5,000 pieces of high-velocity debris were safely retrieved from Low Earth Orbit using our autonomous 'Magnetar' drones, ensuring safe passage for the upcoming lunar supply runs.",
    author: "Nebula Mission Control",
    date: "October 2025",
    img: {
      src: "/images/updates/orbital-cleanup-a1.webp",
      alt: "Autonomous Magnetar drones retrieving space debris in LEO",
    },
    slug: "orbital-cleanup-clearing-path-lunar-logistics-october-2025",
    tags: ["LEO", "Sustainability", "Robotics", "Orbital Safety"],
  },
  {
    id: "u2",
    title: "Quantum Supremacy: First Stable Orbital Neural Uplink (Sep 2025)",
    excerpt:
      "In a breakthrough for interstellar comms, our Quantum Lab 7 successfully maintained a stable neural uplink between the ISS and a ground station for 48 hours. This marks the beginning of unhackable, light-speed data transfer across our lunar network.",
    author: "Nebula Mission Control",
    date: "September 2025",
    img: {
      src: "/images/updates/quantum-uplink-a2.webp",
      alt: "Deep space quantum uplink visualization",
    },
    slug: "quantum-supremacy-first-stable-orbital-neural-uplink-september-2025",
    tags: ["Quantum", "Deep Space", "Data", "Innovation"],
  },
  {
    id: "u3",
    title: "Planetary Defense: NEO Intercept Simulation Success (Aug 2025)",
    excerpt:
      "Sentinel Station has successfully validated the 'Aegis' intercept protocol. The simulation demonstrated a 99.8% success rate in identifying and redirecting Class-C Near-Earth Objects. Protecting our blue oasis is now a measurable reality.",
    author: "Nebula Mission Control",
    date: "August 2025",
    img: {
      src: "/images/updates/planetary-defense-a1.webp",
      alt: "Planetary defense grid monitoring near-earth objects",
    },
    slug: "planetary-defense-neo-intercept-simulation-august-2025",
    tags: ["Defense", "Safety", "AI", "Global Security"],
  },
  {
    id: "u4",
    title: "Astra Habitats: First Permanent Lunar Modules Deployed (July 2025)",
    excerpt:
      "The first three 'Astra' modular habitats have been successfully landed and pressurized in the Shackleton Crater. These modules will house our first permanent crew of 12 engineers and scientists for the lunar mining phase.",
    author: "Nebula Mission Control",
    date: "July 2025",
    img: {
      src: "/images/updates/lunar-habitats-a3.webp",
      alt: "Astra modular habitats on the lunar surface",
    },
    slug: "astra-habitats-first-permanent-lunar-modules-deployed-july-2025",
    tags: ["Lunar", "Architecture", "Habitation", "Expansion"],
  },
  {
    id: "u5",
    title: "Sustainability in Space: The Ethics of Lunar Mining (June 2025)",
    excerpt:
      "Nebula Dynamics hosted the first 'Stellar Ethics' summit to discuss the responsible extraction of lunar Helium-3. We are committed to ensuring that space remains a heritage for all mankind, even as we fuel Earth's clean energy revolution.",
    author: "Nebula Mission Control",
    date: "June 2025",
    img: {
      src: "/images/updates/lunar-mining-a1.webp",
      alt: "Sustainable lunar mining operation concept",
    },
    slug: "sustainability-in-space-ethics-lunar-mining-june-2025",
    tags: ["Ethics", "Sustainability", "Mining", "Policy"],
  },
];

export const upcomingEventsMeta: TEventMeta[] = [
  {
    id: "e1",
    date: "15 Dec 2025",
    title: "Mars Relay Launch",
    location: "Kourou, French Guiana",
    desc: "Deployment of the 'Ares-Link' satellite constellation to enable stable communications with the upcoming Mars mission.",
    slug: "mars-relay-launch-december-2025",
    img: {
      src: "/images/updates/mars-relay.webp",
      alt: "Mars relay satellite launch",
    },
    status: "upcoming",
  },
  {
    id: "e2",
    date: "10 Jan 2026",
    title: "Celestial Architecture Summit",
    location: "Zürich / Meta-Virtual",
    desc: "A global gathering of zero-G architects to discuss the future of orbital cities and deep-space habitats.",
    slug: "celestial-architecture-summit-january-2026",
    img: {
      src: "/images/updates/architecture-summit.webp",
      alt: "Architectural rendering of an orbital city",
    },
    status: "upcoming",
  },
  {
    id: "e3",
    date: "18 Feb 2026",
    title: "Cadet Graduation Ceremony",
    location: "Cape Canaveral",
    desc: "Honoring the first class of 2026 cadets as they transition from simulation to active mission duty.",
    slug: "cadet-graduation-february-2026",
    img: {
      src: "/images/updates/cadet-grad.webp",
      alt: "Aerospace cadets at graduation ceremony",
    },
    status: "upcoming",
  },
  {
    id: "e4",
    date: "20 Mar 2026",
    title: "Titan Probe Deployment",
    location: "Interstellar Hub 1",
    desc: "Final systems check and deployment of the autonomous Titan-V probe for atmospheric survey.",
    slug: "titan-probe-deployment-march-2026",
    img: {
      src: "/images/updates/titan-probe.webp",
      alt: "Deep space probe deployment",
    },
    status: "upcoming",
  },
];

export const ongoingProjectsMeta: TOngoingProjectsMeta[] = [
  {
    id: "op1",
    slug: "planetary-shield-initiative-2025-26",
    title: "Planetary Shield Initiative 2025–26",
    desc: "Expanding our NEO tracking grid to the outer asteroid belt.",
    date: "2025–26",
    status: "ongoing",
    location: "Global Sentinel Stations",
    img: {
      src: "/images/updates/planetary-shield.webp",
      alt: "Visualization of the global planetary shield grid",
    },
  },
  {
    id: "op2",
    slug: "quantum-interstellar-network",
    title: "Quantum Interstellar Network",
    desc: "Building the backbone for unhackable light-speed communications.",
    date: "2025",
    status: "ongoing",
    location: "Orbital Hubs / Earth Downlinks",
    img: {
      src: "/images/updates/quantum-network.webp",
      alt: "Quantum entanglement communication network",
    },
  },
  {
    id: "op3",
    slug: "lunar-habitation-phase-ii",
    title: "Lunar Habitation Phase II",
    desc: "Establishing permanent life support and research clusters on the Moon.",
    date: "2025",
    status: "ongoing",
    location: "Shackleton Crater, Lunar South Pole",
    img: {
      src: "/images/updates/lunar-base.webp",
      alt: "Internal view of a lunar habitation module",
    },
  },
  {
    id: "op4",
    slug: "cadet-leadership-fellowship",
    title: "Cadet Leadership Fellowship",
    desc: "Transforming brilliant young engineers into mission commanders.",
    date: "2025",
    status: "ongoing",
    location: "Multiple Training Facilities",
    img: {
      src: "/images/updates/cadet-fellowship.webp",
      alt: "Cadets training in gravity-simulation chambers",
    },
  },
];

export const fullUpdates: TBlog[] = [
  {
    id: "orbital-cleanup-clearing-path-lunar-logistics-october-2025",
    attributes: {
      title: "Orbital Cleanup: Clearing the Path for Lunar Logistics (Oct 2025)",
      slug: "orbital-cleanup-clearing-path-lunar-logistics-october-2025",
      content: `
        <p>In October 2025, Nebula Dynamics successfully completed a critical milestone in orbital sustainability. Our 'Magnetar' autonomous drone fleet retrieved over 5,000 pieces of high-velocity debris from Low Earth Orbit (LEO), a vital step for the upcoming lunar supply deployments.</p>
        
        <h2>The Kessler Shield Initiative</h2>
        <p>Space debris is the single greatest threat to modern aerospace infrastructure. One small fragment, traveling at orbital speeds, can cause catastrophic damage to active satellites and habitats. Our mission is to proactively clear these pathways.</p>
        
        <h2>Key Highlights of the Phase:</h2>
        <ul>
          <li><strong>Autonomous Retrieval:</strong> Our drones utilized advanced magnetic grappling systems to capture non-cooperative debris without creating more fragments.</li>
          <li><strong>Real-time Debris Mapping:</strong> We updated the global debris catalog with millimeter-level precision for all tracked objects between 200km and 1000km altitude.</li>
          <li><strong>Recycling Protocols:</strong> Retrieved materials are being processed at Orbital Hub 1 to be used as raw feedstock for zero-G 3D printing.</li>
        </ul>

        <h2>Looking Toward the Horizon</h2>
        <p>The success of this cleanup phase ensures that the launch windows for Phase II of the Lunar Habitation project remain safe and predictable. We plan to expand our cleanup operations to Geostationary Orbit (GEO) by early 2026.</p>
      `,
      featuredImage: {
        data: {
          attributes: {
            url: "/images/updates/orbital-cleanup-a1.webp",
            alternativeText: "Magnetar drones clearing debris in orbit",
          },
        },
      },
      author: {
        data: {
          attributes: {
            name: "Nebula Mission Control",
          },
        },
      },
      publishedAt: "2025-10-15T00:00:00.000Z",
    },
  },
  {
    id: "quantum-supremacy-first-stable-orbital-neural-uplink-september-2025",
    attributes: {
      title: "Quantum Supremacy: First Stable Orbital Neural Uplink (Sep 2025)",
      slug: "quantum-supremacy-first-stable-orbital-neural-uplink-september-2025",
      content: `
        <p>Connectivity is the lifeblood of interstellar exploration. In September 2025, Nebula's Quantum Lab 7 achieved what was once considered impossible: a stable, long-term quantum neural uplink between orbital assets and terrestrial command center.</p>

        <h2>Unhackable Communications</h2>
        <p>Traditional radio communications face significant latency and security risks. By utilizing entangled photon pairs, our Quantum Interstellar Network ensures that data is not only transmitted at light-speed but is physically impossible to intercept without detection.</p>

        <h2>Breakthrough Metrics:</h2>
        <ul>
          <li><strong>48-Hour Stability:</strong> The connection was maintained without a single decoherence event for TWO full solar days.</li>
          <li><strong>Zero Latency Feedback:</strong> Remote control of lunar rovers now feels as responsive as terrestrial systems.</li>
          <li><strong>Encrypted Payload:</strong> Successfully transferred 10 Petabytes of encrypted stellar survey data in under 5 minutes.</li>
        </ul>

        <blockquote>"This is the moment the distance between Earth and the Moon effectively vanished. We are now truly a linked civilization." - Dr. Eliana Vance, CSO.</blockquote>
      `,
      featuredImage: {
        data: {
          attributes: {
            url: "/images/updates/quantum-uplink-a2.webp",
            alternativeText: "Quantum communication network visualization",
          },
        },
      },
      author: {
        data: {
          attributes: {
            name: "Nebula Mission Control",
          },
        },
      },
      publishedAt: "2025-09-20T00:00:00.000Z",
    },
  },
];
