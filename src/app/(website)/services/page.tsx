import type { Metadata } from "next";
import { getPageSeo, buildPageMetadata } from "@/lib/pageSeo";
import ServicesClient from "./ServicesClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("services");
  return buildPageMetadata(seo, "services");
}

export default async function ServicesPage() {
  const seo = await getPageSeo("services");
  return (
    <>
      <ServicesClient />
    </>
  );
}
