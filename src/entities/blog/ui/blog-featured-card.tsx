import { ButtonLink, formatDateValue } from "@/shared";
import { BookOpen, ChevronRight, Clock } from "lucide-react";
import Link from "next/link";
import { TFeaturedBlogPosts } from "../model/blog-type";

type Props = {
  post: TFeaturedBlogPosts;
};
export const BlogFeaturedCard = ({ post }: Props) => {
  const isoDate = formatDateValue(post.publishedAt, "iso");
  const displayDate = formatDateValue(post.publishedAt, "shortDate");
  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="rounded-3xl border border-border bg-card p-8 sm:p-12 text-card-foreground shadow-xs"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <BookOpen className="h-3.5 w-3.5" />
            <span>PulseMart Journal · Gear, Audio &amp; Bench Notes</span>
          </span>

          <h1
            id="blog-hero-heading"
            className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
          >
            Build logs, tone guides &amp;{" "}
            <span className="text-primary">hardware deep dives.</span>
          </h1>
        </div>

        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Honest breakdowns of custom peripherals, studio monitoring, and
          one-off instruments straight from our workshop.
        </p>
      </div>

      {/* Главная закреплённая статья */}
      <article className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-border bg-card text-xs font-medium text-muted-foreground lg:col-span-5">
          Featured Cover // 16:10
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-primary px-3 py-0.5 font-semibold text-primary-foreground">
              Featured
            </span>
            <span className="font-semibold text-primary">{post.category}</span>
            <span className="text-muted-foreground">·</span>
            <time
              dateTime={isoDate || undefined}
              className="text-muted-foreground"
            >
              {displayDate || "Date TBD"}
            </time>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            <Link
              href={`/blog/${post.slug}`}
              className="transition-colors hover:text-primary"
            >
              {post.title}
            </Link>
          </h2>

          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-xs">
            <div>
              <span className="font-semibold text-foreground">
                {post.author}
              </span>
              <span className="ml-2 text-muted-foreground">
                · {post.authorRole}
              </span>
            </div>
            <ButtonLink
              href={`/blog/${post.slug}`}
              text="Read Post"
              IconComponent={ChevronRight}
              className="rounded-full bg-primary px-5 py-2.5 font-medium text-primary-foreground shadow-xs transition-all hover:bg-primary/90"
            />
          </div>
        </div>
      </article>
    </section>
  );
};
