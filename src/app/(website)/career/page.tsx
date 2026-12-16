import type { Metadata } from "next";
import { getPageSeo, buildPageMetadata } from "@/lib/pageSeo";
import CareerClient from "./CareerClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("career");
  return buildPageMetadata(seo, "career");
}

export default async function CareerPage() {
  const seo = await getPageSeo("career");
  return (
    <>
      <CareerClient />
    </>
  );
}
