import React from "react";

// Bewegende lijniconen, 22 december 2026. MARINUS: "bij ons 5 stappenplan wil ik ook weer animaties maar nu iconen net als ELT live die
// bewegen zodat je het minimalistisch houd." Zelfde principe als bij ELT Live (raster 48, dunne lijn die zichzelf tekent, één accent),
// met eigen tekeningen. Beweging en stilstand (reduced motion): zakelijk.css.
const L = ({ d, n = 0 }: { d: string; n?: number }) => <path className="li-lijn" pathLength={1} d={d} style={{ "--n": n } as React.CSSProperties} />;
const A = ({ d, n = 0 }: { d: string; n?: number }) => <path className="li-lijn is-accent" pathLength={1} d={d} style={{ "--n": n } as React.CSSProperties} />;
const P = ({ x, y, r = 3, soort = "" }: { x: number; y: number; r?: number; soort?: string }) => <circle className={`li-punt ${soort}`} cx={x} cy={y} r={r} />;
const rond = (x: number, y: number, r: number) => `M${x} ${y - r} a${r} ${r} 0 1 1 0 ${2 * r} a${r} ${r} 0 1 1 0 ${-2 * r}`;

export const ICONEN = {
  basis: <><L d="M7 10 H41 V38 H7 Z" /><L d="M7 18 H41" n={1} /><L d="M14 25 H24" n={2} /><L d="M14 31 H21" n={3} /><A d="M29 25 H35 V32 H29 Z" n={4} /></>,
  plan: <><L d="M12 9 H36 V41 H12 Z" /><L d="M19 6 H29 V12 H19 Z" n={1} /><L d="M26 21 H31" n={2} /><L d="M26 31 H31" n={3} /><A d="M17 21 L19 23 L22 18.5" n={4} /><A d="M17 31 L19 33 L22 28.5" n={6} /></>,
  realisatie: <><P x={24} y={24} r={4} soort="is-hart" /><g className="li-draai"><L d={rond(24, 9, 3.5)} n={1} /><L d={rond(39, 24, 3.5)} n={2} /><L d={rond(24, 39, 3.5)} n={3} /><L d={rond(9, 24, 3.5)} n={4} /><L d="M24 13 V18" n={2} /><L d="M35 24 H30" n={3} /><L d="M24 35 V30" n={4} /><L d="M13 24 H18" n={5} /></g></>,
  marketing: <><L d="M9 20 H16 L31 12 V36 L16 28 H9 Z" /><L d="M14 28 L17 38 H21 L19 29.5" n={2} /><A d="M36 19 C38 22 38 26 36 29" n={4} /><A d="M40 15 C44 20 44 28 40 33" n={5} /></>,
  opschalen: <><L d="M7 41 H41" /><L d="M11 41 V32 H17 V41" n={1} /><L d="M21 41 V26 H27 V41" n={2} /><L d="M31 41 V19 H37 V41" n={3} /><A d="M9 24 L22 15 L36 8" n={5} /><P x={36} y={8} soort="is-laat" /></>,
  lokaal: <><L d="M7 22 L24 8 L41 22" /><L d="M12 18 V40 H36 V18" n={1} /><L d="M18 25 H30 V34 H18 Z" n={3} /><P x={24} y={29.5} r={2.5} soort="is-hart" /></>,
  akkoord: <><L d={rond(24, 24, 16)} /><A d="M16.5 24.5 L22 30 L32 18.5" n={4} /></>,
  logboek: <><L d="M11 7 H37 V41 H11 Z" /><L d="M18 16 H30" n={2} /><L d="M18 23 H30" n={3} /><A d="M18 30 H26" n={5} /></>,
  sleutel: <><L d="M11 21 H37 V40 H11 Z" /><L d="M16 21 V15 C16 5 32 5 32 15 V21" n={2} /><P x={24} y={30.5} soort="is-hart" /></>,
};
export type IcoonNaam = keyof typeof ICONEN;
export function Lijnicoon({ naam }: { naam: IcoonNaam }) {
  return <svg className="li" viewBox="0 0 48 48" width="56" height="56" aria-hidden="true" focusable="false">{ICONEN[naam]}</svg>;
}
