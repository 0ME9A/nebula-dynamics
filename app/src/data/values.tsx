import { FaRocket, FaSatellite, FaMicrochip, FaUserAstronaut } from "react-icons/fa6";
import { FaGlobeAmericas, FaShieldAlt, FaAtom, FaLightbulb } from "react-icons/fa";
import { IoPlanet, IoInfinite } from "react-icons/io5";
import { GiOrbit, GiTelescopicBaton, } from "react-icons/gi";
import { MdPrecisionManufacturing, MdOutlineSecurity } from "react-icons/md";

export const focusAreas = [
  {
    id: "a1",
    title: "Orbital Innovation",
    desc: "Developing next-generation satellite constellations for global connectivity and monitoring.",
    icon: <FaSatellite />,
  },
  {
    id: "a2",
    title: "Quantum Supremacy",
    desc: "Pushing the boundaries of orbital quantum computing and unhackable data encryption.",
    icon: <FaMicrochip />,
  },
  {
    id: "a3",
    title: "Planetary Defense",
    desc: "Identifying and mitigating potential celestial threats to ensure the safety of our home planet.",
    icon: <MdOutlineSecurity />,
  },
  {
    id: "a4",
    title: "Deep Space Logistics",
    desc: "Sustainable resource management and long-range transport for interstellar missions.",
    icon: <FaRocket />,
  },
  {
    id: "a5",
    title: "Space Habitation",
    desc: "Architecting modular habitats for living and working in extreme zero-gravity environments.",
    icon: <GiOrbit />,
  },
  {
    id: "a6",
    title: "The Cadet Academy",
    desc: "Elite training programs for the next generation of aerospace engineers and mission commanders.",
    icon: <FaUserAstronaut />,
  },
];

export const ourCoreValues = [
  {
    id: "cv1",
    title: "Unbounded Innovation",
    desc: "We push the limits of physics and engineering to achieve the impossible.",
    icon: <FaLightbulb />,
  },
  {
    id: "cv2",
    title: "Planetary Stewardship",
    desc: "Responsible exploration and management of our solar system's resources.",
    icon: <FaGlobeAmericas />,
  },
  {
    id: "cv3",
    title: "Zero-Gravity Vision",
    desc: "Architecting a future where human civilization thrives across the stars.",
    icon: <IoPlanet />,
  },
  {
    id: "cv4",
    title: "Mission Reliability",
    desc: "Uncompromising precision, safety, and transparency in every launch.",
    icon: <FaShieldAlt />,
  },
  {
    id: "cv5",
    title: "Cosmic Curiosity",
    desc: "The relentless drive to explore the unknown and answer humanity's biggest questions.",
    icon: <GiTelescopicBaton />,
  },
];
