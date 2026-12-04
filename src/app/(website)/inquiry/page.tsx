import type { Metadata } from "next";
import {
  getPageSeo,
  buildPageMetadata,
} from "@/lib/pageSeo";

import InquiryClient from "./InquiryClient";

// Fetch latest admin-managed SEO data
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("inquiry");

  return buildPageMetadata(seo, "inquiry");
}

export default async function InquiryPage() {
  const seo = await getPageSeo("inquiry");

  return (
    <>

      <InquiryClient />
    </>
  );
}