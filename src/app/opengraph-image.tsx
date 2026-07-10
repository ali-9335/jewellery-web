import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Dynamically generated Open Graph / Twitter share image.
 * Uses only standard latin characters so no external font download
 * is required at build time. Edit the markup to customise the card.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "72px",
          background: "#f7f3ea",
          color: "#163a2c",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 14,
            textTransform: "uppercase",
            color: "#b8893f",
          }}
        >
          {siteConfig.meta.hallmark} · Est. {siteConfig.meta.foundedYear}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 96,
            fontWeight: 600,
            letterSpacing: -1,
          }}
        >
          {siteConfig.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 18,
            width: 280,
            height: 1,
            background: "#c79a4e",
          }}
        />

        <div
          style={{
            display: "flex",
            marginTop: 22,
            fontSize: 34,
            color: "#3c5247",
          }}
        >
          {siteConfig.tagline} — fine jewellery in {siteConfig.address.city}
        </div>
      </div>
    ),
    { ...size },
  );
}
