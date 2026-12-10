import { BlogLatestCard, TBlogPosts } from "@/entities/blog";

type Props = {
  posts: TBlogPosts[];
};

export const LatestBlogs = ({ posts }: Props) => {
  return (
    <section aria-labelledby="latest-articles-heading" className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2
          id="Latest-blogs-heading"
          className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          Latest Guides & Build Notes
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {posts.map((post, index) => {
          const IconComponent = post.icon;
          return (
            <BlogLatestCard
              key={index}
              post={post}
              IconComponent={IconComponent}
            />
          );
        })}
      </div>
    </section>
  );
};
