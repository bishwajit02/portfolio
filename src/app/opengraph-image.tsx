import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Preview card for shared links (LinkedIn, X, Slack...). Built once at build time.
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const initials = site.name.split(" ").map((w) => w[0]).join("");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #09090b 0%, #1e1b4b 60%, #4338ca 100%)",
          color: "#fafafa",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: 20,
            background: "#fafafa",
            color: "#09090b",
            fontSize: 36,
            fontWeight: 700,
          }}
        >
          {initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ marginTop: 16, fontSize: 36, color: "#c7d2fe" }}>{site.role}</div>
        </div>
      </div>
    ),
    size,
  );
}
