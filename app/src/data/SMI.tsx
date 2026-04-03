import type { SMINames } from "../ts";
import type { JSX } from "react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io5";
import { FaYoutube } from "react-icons/fa";

export const SMI_KEYS: SMINames[] = [
  "twitter",
  "linkedin",
  "instagram",
  "facebook",
  "youtube",
];

export const SMI: Record<SMINames, JSX.Element> = {
  twitter: <FaXTwitter />,
  linkedin: <FaLinkedinIn />,
  instagram: <IoLogoInstagram />,
  facebook: <FaFacebookF />,
  youtube: <FaYoutube />,
};
