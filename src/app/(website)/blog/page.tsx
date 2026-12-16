import type { Metadata } from "next";
import { getPageSeo, buildPageMetadata } from "@/lib/pageSeo";
import BlogClient from "./BlogClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("blog");
  return buildPageMetadata(seo, "blog");
}

export default async function BlogPage() {
  const seo = await getPageSeo("blog");
  return (
    <>
      <BlogClient />
    </>
  );
}
