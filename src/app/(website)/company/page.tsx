import type { Metadata } from "next";
import CompanyClient from "./CompanyClient";

import {
  getPageSeo,
  buildPageMetadata,
} from "@/lib/pageSeo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("company");

  return buildPageMetadata(seo, "company");
}

export default async function CompanyPage() {
  const seo = await getPageSeo("company");

  return (
    <>

      <CompanyClient />
    </>
  );
}