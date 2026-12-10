import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  ButtonLink,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  formatDateValue,
} from "@/shared";
import { TMainBlogPosts } from "../model/blog-type";

type Props = {
  post: TMainBlogPosts;
};

export const BlogMainCard = ({ post }: Props) => {
  const isoDate = formatDateValue(post.publishedAt, "iso");
  const displayDate = formatDateValue(post.publishedAt, "shortDate");

  return (
    <Card
      key={post.id}
      className="p-0 group flex flex-col justify-between overflow-hidden rounded-3xl bg-card shadow-sm border border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div>
        <CardHeader className="relative aspect-video w-full">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </CardHeader>

        <CardContent className="p-6">
          <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
            {post.category}
          </span>
          <CardTitle className="mt-2 text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </CardTitle>
          <CardDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </CardDescription>
        </CardContent>
      </div>

      <CardFooter className="flex items-center justify-between border-t border-border px-6 py-4 text-muted-foreground">
        <time dateTime={isoDate || undefined}>{displayDate || "Date TBD"}</time>
        <ButtonLink
          href={`/blog/${post.slug}`}
          text="Read Post"
          IconComponent={ChevronRight}
        />
      </CardFooter>
    </Card>
  );
};
