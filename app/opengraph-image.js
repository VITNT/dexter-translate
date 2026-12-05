import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Dexter: real-time sign language translator for ASL and Cambodian Sign Language";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoData = await readFile(join(process.cwd(), "public/logo.png"), "base64");
const logoSrc = `data:image/png;base64,${logoData}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#ffffff",
          color: "#172033"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <img src={logoSrc} width={132} height={132} alt="" />
          <div style={{ fontSize: 96, fontWeight: 700, color: "#1a73e8", letterSpacing: -3 }}>Dexter</div>
        </div>
        <div style={{ marginTop: 44, fontSize: 60, fontWeight: 700, letterSpacing: -2, lineHeight: 1.1 }}>
          Real-time sign language translation
        </div>
        <div style={{ marginTop: 24, fontSize: 32, color: "#5f6b7a" }}>
          American and Cambodian Sign Language, in your browser
        </div>
      </div>
    ),
    size
  );
}
