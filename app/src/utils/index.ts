import type { SMINames } from "../ts";
import type { JSX } from "react";
import { SMI } from "../data/SMI";

export function getSMI(name: string): JSX.Element {
  return SMI[name.toLowerCase() as SMINames];
}

export function padZero(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}
