import { MainBlogs } from "@/widgets/blog";
import { CatalogCore } from "@/widgets/catalog";
import { NextDrop, UpcomingDrops } from "@/widgets/drop";
import { CORE_CATALOG, UPCOMING_DROPS, MAIN_BLOG_POSTS } from "@/shared";
import { BannerManifesto } from "@/widgets/banner";

export default function Home() {
  const featuredDrop = UPCOMING_DROPS[0] ?? null;
  const restDrops = UPCOMING_DROPS.slice(1, 5);

  return (
    <>
      <NextDrop
        title={featuredDrop.title}
        price={featuredDrop.price}
        image={featuredDrop.image}
        startsAtIso={featuredDrop.startsAtIso}
        endsAtIso={featuredDrop.endsAtIso}
        quantity={featuredDrop.quantity}
        slug={featuredDrop.slug}
        craftsmanship={featuredDrop.craftsmanship}
      />

      <CatalogCore catalogItems={CORE_CATALOG} />
      <UpcomingDrops drops={restDrops} />
      <BannerManifesto />

      <MainBlogs posts={MAIN_BLOG_POSTS} />
    </>
  );
}
