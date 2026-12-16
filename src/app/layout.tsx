import type { ReactNode } from "react";
import Script from "next/script";
import { headers } from "next/headers";
import {
  getRuntimeSeo,
  parseBodyScripts,
  parseHeadHtml,
} from "@/lib/runtimeSeo";

function HeadScripts({ html }: { html?: string | null }) {
  const parsed = parseHeadHtml(html);

  return (
    <>
      {parsed.metas.map((meta, index) => (
        <meta key={`seo-meta-${index}`} {...meta} />
      ))}

      {parsed.links.map((link, index) => (
        <link key={`seo-link-${index}`} {...link} />
      ))}

      {parsed.styles.map((style, index) => (
        <style
          key={`seo-style-${index}`}
          dangerouslySetInnerHTML={{ __html: style }}
        />
      ))}

      {parsed.scripts.map((script, index) => {
        const id = `seo-head-script-${index}`;

        if (script.src) {
          return (
            <Script
              key={id}
              id={id}
              src={script.src}
              strategy="beforeInteractive"
              {...(script.async ? { async: true } : {})}
              {...(script.defer ? { defer: true } : {})}
              {...(script.type ? { type: script.type } : {})}
              {...(script.nonce ? { nonce: script.nonce } : {})}
            />
          );
        }

        return (
          <Script
            key={id}
            id={id}
            strategy="beforeInteractive"
            {...(script.type ? { type: script.type } : {})}
            {...(script.nonce ? { nonce: script.nonce } : {})}
          >
            {script.content || ""}
          </Script>
        );
      })}
    </>
  );
}

function BodyScripts({ html }: { html?: string | null }) {
  const parsed = parseBodyScripts(html);

  return (
    <>
      {parsed.scripts.map((script, index) => (
        <script
          key={`seo-body-script-${index}`}
          {...(script.src ? { src: script.src } : {})}
          {...(script.type ? { type: script.type } : {})}
          {...(script.async ? { async: true } : {})}
          {...(script.defer ? { defer: true } : {})}
          {...(!script.src
            ? {
                dangerouslySetInnerHTML: {
                  __html: script.content || "",
                },
              }
            : {})}
        />
      ))}

      {parsed.noscripts.map((html, index) => (
        <noscript
          key={`seo-body-noscript-${index}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ))}
    </>
  );
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const headerStore = await headers();
  const pathname = headerStore.get("x-mvnl-pathname") || "/";
  const seo = await getRuntimeSeo(pathname);

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <HeadScripts html={seo?.headScript} />
      </head>

      <body>
        {/* API-managed bodyScript is intentionally the first body content. */}
        <BodyScripts html={seo?.bodyScript} />

        {children}

        {/* Existing Google Analytics - unchanged */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PSEK4EQFM9"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PSEK4EQFM9');
          `}
        </Script>
      </body>
    </html>
  );
}
