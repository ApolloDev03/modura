import type { Metadata } from "next";
import {
  getPageSeo,
  buildPageMetadata,
} from "@/lib/pageSeo";
import ContactClient from "./ContactClient";

// Fetch the latest admin-managed metadata for each server request.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("contact-us");
  return buildPageMetadata(seo, "contact-us");
}

export default async function ContactPage() {
  const seo = await getPageSeo("contact-us");

  return (
    <>
      <ContactClient />
    </>
  );
}