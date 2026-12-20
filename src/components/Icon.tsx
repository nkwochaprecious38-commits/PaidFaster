const P: Record<string, string> = {
  chart: "M4 19V9m6 10V5m6 14v-7m5 7H3",
  mail: "M3 7l9 6 9-6M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z",
  card: "M3 8h18M3 6h18a0 0 0 010 0v12H3V6zm3 9h4",
  link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1",
  shield: "M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3zm-3 9l2 2 4-4",
  users: "M16 11a3 3 0 100-6 3 3 0 000 6zM8 12a3 3 0 100-6 3 3 0 000 6zm8 2c3 0 5 1.5 5 4v1h-6m-7-5c3 0 5 1.5 5 4v1H1v-1c0-2.5 2-4 5-4z",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  check: "M5 13l4 4L19 7",
  arrow: "M5 12h14m-6-6l6 6-6 6",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zm7 12l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z",
  clock: "M12 7v5l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z",
  file: "M7 3h7l5 5v13H7V3zm7 0v5h5M10 13h6m-6 3h6",
  upload: "M12 16V4m0 0l-4 4m4-4l4 4M4 20h16",
  bell: "M6 16V11a6 6 0 1112 0v5l2 2H4l2-2zm4 4a2 2 0 004 0",
  gear: "M12 15a3 3 0 100-6 3 3 0 000 6zm7.4-2a7.5 7.5 0 000-2l2-1.5-2-3.5-2.3 1a7.5 7.5 0 00-1.7-1L15 3h-4l-.4 3a7.5 7.5 0 00-1.7 1l-2.3-1-2 3.5 2 1.5a7.5 7.5 0 000 2l-2 1.5 2 3.5 2.3-1a7.5 7.5 0 001.7 1l.4 3h4l.4-3a7.5 7.5 0 001.7-1l2.3 1 2-3.5-2-1.5z",
  home: "M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9z",
  menu: "M4 7h16M4 12h16M4 17h16",
  x: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  dollar: "M12 3v18m4-14c-1-1.5-2.4-2-4-2-2.4 0-4 1.2-4 3s1.6 2.6 4 3 4 1.2 4 3-1.6 3-4 3c-1.8 0-3.2-.6-4.2-2",
  logout: "M9 4H5a1 1 0 00-1 1v14a1 1 0 001 1h4m6-4l5-4-5-4m5 4H9",
};
export function Icon({ n, className = "h-5 w-5", stroke = 1.7 }: { n: keyof typeof P | string; className?: string; stroke?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={P[n] ?? P.spark} />
    </svg>
  );
}
