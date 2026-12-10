import { NavTrail } from "@/shared";
import { BannerCta } from "@/widgets/banner";
import { AboutHero, CoreProtocols, DistributionModule } from "@/widgets/about";

export default function About() {
  return (
    <>
      <NavTrail
        items={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />
      <AboutHero />
      <CoreProtocols />
      <DistributionModule />
      <BannerCta />
    </>
  );
}
