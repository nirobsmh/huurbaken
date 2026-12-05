import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { defaultLocale, hasLocale, locales } from "@/i18n/config";
import en from "@/i18n/messages/en.json";
import nl from "@/i18n/messages/nl.json";

/*
 * The preview image shown when a page is shared (WhatsApp, LinkedIn, X, Slack…). One per
 * language, generated at build time and used by every page under app/[lang].
 */

export const alt = "Huurbaken";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The wordmark in this file is already converted to outlines, so no font is needed for it.
const logo = await readFile(join(process.cwd(), "brand/huurbaken-logo-reversed.svg"), "base64");

// The mark from brand/huurbaken-mark.svg, recolored for the navy background.
const mark = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M8 22.5 L24 10 L40 22.5 V39 a3 3 0 0 1 -3 3 H11 a3 3 0 0 1 -3 -3 Z" fill="#1D3A54" stroke="#1D3A54" stroke-width="2" stroke-linejoin="round"/><path d="M19.5 42 V33.5 a4.5 4.5 0 0 1 9 0 V42 Z" fill="#B8492A"/><g stroke="#E07A55" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M24 6.2 V1.8"/><path d="M17.6 7.6 L14.8 4.8"/><path d="M30.4 7.6 L33.2 4.8"/></g></svg>`,
).toString("base64");

const dictionaries = { nl, en };

// Build both images ahead of time instead of on the first request.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { hero } = dictionaries[hasLocale(lang) ? lang : defaultLocale].home;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: "#13293D",
        color: "#F6F1E9",
        borderTop: "12px solid #B8492A",
      }}
    >
      <img
        src={`data:image/svg+xml;base64,${mark}`}
        width={460}
        height={460}
        alt=""
        style={{ position: "absolute", right: -40, bottom: -36 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          width: "100%",
        }}
      >
        <img src={`data:image/svg+xml;base64,${logo}`} width={352} height={64} alt="" />
        <div style={{ maxWidth: 820, fontSize: 66, lineHeight: 1.1, letterSpacing: -1.5 }}>
          {hero.title}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            maxWidth: 760,
            columnGap: 36,
            rowGap: 10,
            fontSize: 28,
            color: "rgba(246,241,233,0.8)",
          }}
        >
          {hero.points.map((point) => (
            <div key={point} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#E07A55" }} />
              {point}
            </div>
          ))}
        </div>
      </div>
    </div>,
    size,
  );
}
