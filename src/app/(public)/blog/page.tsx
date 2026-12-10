import { BLOG_POSTS, FEATURED_BLOG_POST, NavTrail } from "@/shared";
import { BlogFeaturedCard } from "@/entities/blog";
import { LatestBlogs } from "@/widgets/blog";
import { BannerAlerts } from "@/widgets/banner";

export default function Blog() {
  return (
    <>
      <NavTrail
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
      />
      <BlogFeaturedCard post={FEATURED_BLOG_POST} />
      <LatestBlogs posts={BLOG_POSTS} />
      <BannerAlerts />
    </>
  );
}
