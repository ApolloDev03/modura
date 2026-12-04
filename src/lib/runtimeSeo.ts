import "server-only";

import { getPageSeo, type SeoPageKey } from "@/lib/pageSeo";
import { fetchDetailSeo } from "@/lib/detailSeo";

export type RuntimeSeo = {
  headScript?: string | null;
  bodyScript?: string | null;
} | null;

function cleanPath(pathname: string): string {
  const path = pathname.split("?")[0].split("#")[0];
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "");
}

export async function getRuntimeSeo(
  pathname: string
): Promise<RuntimeSeo> {
  const path = cleanPath(pathname);

  const staticPages: Record<string, SeoPageKey> = {
    "/": "home",
    "/company": "company",
    "/contact": "contact-us",
    "/services": "services",
    "/softwareexpertise": "software-expertise",
    "/portfolio": "portfolio",
    "/career": "career",
    "/inquiry": "inquiry",
    "/blog": "blog",
  };

  const pageKey = staticPages[path];

  if (pageKey) {
    return getPageSeo(pageKey);
  }

  const serviceMatch = path.match(/^\/servicedetail\/([^/]+)$/i);
  if (serviceMatch) {
    return fetchDetailSeo("serviceDetail", {
      slug: decodeURIComponent(serviceMatch[1]),
    });
  }

  const blogMatch = path.match(/^\/blogDetail\/([^/]+)$/i);
  if (blogMatch) {
    return fetchDetailSeo("blogDetail", {
      slug: decodeURIComponent(blogMatch[1]),
    });
  }

  const softwareMatch = path.match(/^\/softwareexpertise\/([^/]+)$/i);
  if (softwareMatch) {
    return fetchDetailSeo("softwareDetail", {
      slug: decodeURIComponent(softwareMatch[1]),
    });
  }

  const portfolioMatch = path.match(/^\/portfolio\/([^/]+)$/i);
  if (portfolioMatch) {
    return fetchDetailSeo("portfolios", {
      category: decodeURIComponent(portfolioMatch[1]),
      type: "3d",
      page: 1,
      limit: 12,
    });
  }

  return null;
}

type HeadScript = {
  src?: string;
  content?: string;
  type?: string;
  async?: boolean;
  defer?: boolean;
  nonce?: string;
};

type HeadResult = {
  scripts: HeadScript[];
  metas: Array<Record<string, string>>;
  links: Array<Record<string, string>>;
  styles: string[];
};

function getAttr(attrs: string, name: string): string {
  const pattern = new RegExp(
    `(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i"
  );

  const match = attrs.match(pattern);
  return match?.[1] ?? match?.[2] ?? match?.[3] ?? "";
}

export function parseHeadHtml(html?: string | null): HeadResult {
  const result: HeadResult = {
    scripts: [],
    metas: [],
    links: [],
    styles: [],
  };

  if (!html) return result;

  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;

  for (const match of html.matchAll(scriptRegex)) {
    const attrs = match[1] || "";
    const content = match[2] || "";

    result.scripts.push({
      ...(getAttr(attrs, "src")
        ? { src: getAttr(attrs, "src") }
        : {}),
      ...(content.trim()
        ? { content: content.trim() }
        : {}),
      ...(getAttr(attrs, "type")
        ? { type: getAttr(attrs, "type") }
        : {}),
      ...(getAttr(attrs, "nonce")
        ? { nonce: getAttr(attrs, "nonce") }
        : {}),
      ...( /\basync\b/i.test(attrs) ? { async: true } : {}),
      ...( /\bdefer\b/i.test(attrs) ? { defer: true } : {}),
    });
  }

  const metaRegex = /<meta\b([^>]*)>/gi;

  for (const match of html.matchAll(metaRegex)) {
    const attrs = match[1] || "";
    const name = getAttr(attrs, "name");
    const property = getAttr(attrs, "property");
    const content = getAttr(attrs, "content");

    if (name || property) {
      result.metas.push({
        ...(name ? { name } : {}),
        ...(property ? { property } : {}),
        ...(content ? { content } : {}),
      });
    }
  }

  const linkRegex = /<link\b([^>]*)>/gi;

  for (const match of html.matchAll(linkRegex)) {
    const attrs = match[1] || "";
    const rel = getAttr(attrs, "rel");
    const href = getAttr(attrs, "href");

    if (!rel || !href) continue;

    result.links.push({
      rel,
      href,
      ...(getAttr(attrs, "as")
        ? { as: getAttr(attrs, "as") }
        : {}),
      ...(getAttr(attrs, "type")
        ? { type: getAttr(attrs, "type") }
        : {}),
      ...(getAttr(attrs, "media")
        ? { media: getAttr(attrs, "media") }
        : {}),
      ...(getAttr(attrs, "crossorigin")
        ? { crossOrigin: getAttr(attrs, "crossorigin") }
        : {}),
    });
  }

  const styleRegex = /<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi;

  for (const match of html.matchAll(styleRegex)) {
    if (match[1]?.trim()) {
      result.styles.push(match[1]);
    }
  }

  return result;
}

export function parseBodyScripts(html?: string | null) {
  const scripts: Array<{
    src?: string;
    content?: string;
    type?: string;
    async?: boolean;
    defer?: boolean;
  }> = [];

  const noscripts: string[] = [];

  if (!html) return { scripts, noscripts };

  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;

  for (const match of html.matchAll(scriptRegex)) {
    const attrs = match[1] || "";
    const content = match[2] || "";

    scripts.push({
      ...(getAttr(attrs, "src")
        ? { src: getAttr(attrs, "src") }
        : {}),
      ...(content.trim()
        ? { content: content.trim() }
        : {}),
      ...(getAttr(attrs, "type")
        ? { type: getAttr(attrs, "type") }
        : {}),
      ...( /\basync\b/i.test(attrs) ? { async: true } : {}),
      ...( /\bdefer\b/i.test(attrs) ? { defer: true } : {}),
    });
  }

  const noscriptRegex = /<noscript\b[^>]*>([\s\S]*?)<\/noscript\s*>/gi;

  for (const match of html.matchAll(noscriptRegex)) {
    if (match[1]?.trim()) {
      noscripts.push(match[1].trim());
    }
  }

  return { scripts, noscripts };
}
