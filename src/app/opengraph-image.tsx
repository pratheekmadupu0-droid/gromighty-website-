import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#040F20",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          border: "2px solid rgba(54, 214, 231, 0.35)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: "#36D6E7",
            fontSize: "20px",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              width: "40px",
              height: "2px",
              background: "#36D6E7",
              display: "block",
            }}
          />
          GROMIGHTY · Digital &amp; AI Solutions
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: "84px",
              fontWeight: 700,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
              color: "#F5F8FF",
              textTransform: "uppercase",
            }}
          >
            <span>We build what&apos;s&nbsp;</span>
            <span style={{ color: "#36D6E7" }}>next.</span>
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "rgba(245, 248, 255, 0.72)",
              maxWidth: "860px",
            }}
          >
            Websites · Automation · Custom CRM · AI Agents · Voice AI · Digital
            Growth
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(245, 248, 255, 0.16)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "rgba(245, 248, 255, 0.56)",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>Engineering · Automation · Applied AI</span>
          <span style={{ color: "#36D6E7" }}>gromighty-website.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
