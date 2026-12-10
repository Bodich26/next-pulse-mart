import { Cpu, Gavel, PackageCheck, ShieldCheck } from "lucide-react";

export const SYSTEM_METRICS = [
  {
    label: "Direct Catalog SKUs",
    value: "128+",
    detail: "Fixed-price dispatch",
  },
  {
    label: "Custom Shop Units",
    value: "01 / 01",
    detail: "Serialized hardware",
  },
  {
    label: "Escrow Settlement",
    value: "100%",
    detail: "Verified transactions",
  },
  { label: "Avg Dispatch Time", value: "< 24h", detail: "Armored logistics" },
];

export const CORE_PROTOCOLS = [
  {
    code: "Protocol 01",
    title: "Zero Compromise Hardware",
    description:
      "Every piece of gear in our Core Catalog—from CNC-milled mechanical decks to high-output baritone pickups—is engineered for heavy daily abuse and acoustic precision.",
    icon: Cpu,
  },
  {
    code: "Protocol 02",
    title: "Curated Admin Auctions",
    description:
      "We do not clutter our catalog with bidding wars. Auctions are strictly reserved for one-off custom shop builds hand-selected by PulseMart engineers and featured on the main terminal.",
    icon: Gavel,
  },
  {
    code: "Protocol 03",
    title: "Direct Telemetry & Authenticity",
    description:
      "Each custom build ships with a laser-etched serial plate and cryptographic provenance log. No middlemen, no inflated retail markups, no synthetic fluff.",
    icon: ShieldCheck,
  },
  {
    code: "Protocol 04",
    title: "Rapid Armored Fulfillment",
    description:
      "All direct catalog orders are locked in inventory immediately upon checkout and dispatched from our central vault within one business cycle.",
    icon: PackageCheck,
  },
];

export const ARCHITECTURE_STEPS = [
  {
    step: "01",
    sector: "Core Catalog // Direct Acquisition",
    summary:
      "Browse studio audio, custom peripherals, and limited apparel at transparent fixed prices. Add units to your manifest and execute instant checkout without waiting for timers.",
  },
  {
    step: "02",
    sector: "Featured Drops // Single-Lot Auctions",
    summary:
      "Monitor the main terminal banner for admin-curated prototype instruments and rare hardware. Place binding bids with anti-snipe protection (+30s extension on final-second bids).",
  },
  {
    step: "03",
    sector: "Escrow & Dispatch // Verified Delivery",
    summary:
      "Once settlement clears, your hardware undergoes final bench calibration before sealed transit with live tracking telemetry in your Operator Dossier.",
  },
];
