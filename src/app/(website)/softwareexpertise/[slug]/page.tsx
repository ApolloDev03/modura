import type { Metadata } from "next";
import { fetchDetailSeo, detailMetadata } from "@/lib/detailSeo";
import SoftwareExpertiseClient from "./SoftwareExpertiseClient";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

async function seoData(slug: string) {
  return fetchDetailSeo("softwareDetail", { slug });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await seoData(slug);
  return detailMetadata(item, slug, "softwareexpertise", "Software Expertise", "website");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return (
    <>
      <SoftwareExpertiseClient />
    </>
  );
}
