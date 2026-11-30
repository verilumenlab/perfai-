import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";
export const alt = `${siteConfig.brandDisplay} — ${siteConfig.descriptor}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const logoBytes = await readFile(
    join(process.cwd(), "public/images/brand/perfai-mark.png")
  );
  const logoSrc = `data:image/png;base64,${logoBytes.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          backgroundColor: "#070B16",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <img
            src={logoSrc}
            alt="perfai"
            width={96}
            height={96}
            style={{ objectFit: "contain", borderRadius: "18px" }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "42px",
              fontWeight: 800,
              letterSpacing: "-1px",
            }}
          >
            perfai
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "44px",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.5px",
              color: "#FFFFFF",
            }}
          >
            {siteConfig.descriptor}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#7DD3FC",
              lineHeight: 1.4,
            }}
          >
            {siteConfig.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "18px",
            color: "#9DB0C7",
          }}
        >
          perfai.in
        </div>
      </div>
    ),
    { ...size }
  );
}
