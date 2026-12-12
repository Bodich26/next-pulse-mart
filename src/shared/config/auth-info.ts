import { Fingerprint, PackageCheck, ShieldCheck } from "lucide-react";

export const SECURITY_GUARANTEES = [
  {
    code: "AUTH-01",
    label: "Encrypted Session",
    detail: "HTTP-only TLS 1.3 token",
    icon: ShieldCheck,
  },
  {
    code: "AUTH-02",
    label: "Escrow & Bidding Access",
    detail: "Verified operator tier",
    icon: Fingerprint,
  },
];

export const ONBOARDING_PERKS = [
  {
    code: "TIER-01",
    label: "Instant Catalog Access",
    detail: "Direct fixed-price checkout",
    icon: PackageCheck,
  },
  {
    code: "TIER-02",
    label: "Verified Auction Clearance",
    detail: "Bid on 01/01 custom drops",
    icon: Fingerprint,
  },
];
