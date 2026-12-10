import { ArrowUpRight, Clock, LucideIcon } from "lucide-react";
import Link from "next/link";
import { TBlogPosts } from "../model/blog-type";
import { ButtonLink, Card, formatDateValue } from "@/shared";

type Props = {
  post: TBlogPosts;
  IconComponent: LucideIcon;
};
export const BlogLatestCard = ({ post, IconComponent }: Props) => {
  const isoDate = formatDateValue(post.publishedAt, "iso");
  const displayDate = formatDateValue(post.publishedAt, "shortDate");
  return (
    <Card
      key={post.slug}
      className="group flex flex-col justify-between p-8 text-card-foreground shadow-xs transition-colors hover:border-ring"
    >
      <div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-primary">{post.category}</span>
          <div className="flex items-center gap-3 text-muted-foreground">
            <IconComponent className="h-4 w-4" />
          </div>
        </div>

        <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {post.excerpt}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
        <time
          dateTime={isoDate || undefined}
          className="font-medium text-muted-foreground"
        >
          {displayDate || "Date TBD"}
        </time>
        <ButtonLink
          href={`/blog/${post.slug}`}
          text="Read Post"
          IconComponent={ArrowUpRight}
        />
      </div>
    </Card>
  );
};
