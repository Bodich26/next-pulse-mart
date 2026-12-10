import { Headphones } from "lucide-react";

export type TBlogPosts = {
  id: string;
  slug: string;
  category: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  icon: typeof Headphones;
};

export type TFeaturedBlogPosts = {
  slug: string;
  category: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
};

export type TMainBlogPosts = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  image: string;
  slug: string;
};
