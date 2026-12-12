import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Chiedozie Onyekwelu (Dozie) — Full-Stack Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

async function loadPortraitDataUrl(): Promise<string | null> {
  try {
    const file = await readFile(
      join(process.cwd(), "public/me/hero-portrait.png")
    );
    return `data:image/png;base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const portraitSrc = await loadPortraitDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#100E0D",
          color: "#F5F3EF",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Warm matte ember ambient glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 78% 55%, rgba(232,107,44,0.32) 0%, rgba(232,107,44,0.08) 42%, rgba(16,14,13,0) 72%), radial-gradient(circle at 12% 18%, rgba(232,107,44,0.14) 0%, rgba(16,14,13,0) 55%)",
          }}
        />

        {/* Left Editorial Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: portraitSrc ? "64%" : "100%",
            height: "100%",
            padding: "54px 58px",
            position: "relative",
            zIndex: 10,
          }}
        >
          {/* Top identity row */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#E86B2C",
              }}
            />
            <span
              style={{
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#E86B2C",
              }}
            >
              Chiedozie Onyekwelu · Dozie
            </span>
          </div>

          {/* Center headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                fontSize: 74,
                fontWeight: 800,
                letterSpacing: "-0.045em",
                lineHeight: 0.96,
                color: "#F5F3EF",
              }}
            >
              Full-Stack Software Engineer
            </div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 400,
                color: "#B5AFA8",
                lineHeight: 1.4,
                maxWidth: "660px",
              }}
            >
              Building production-ready web applications, booking engines, CRM
              workflows &amp; real-time systems.
            </div>
          </div>

          {/* Bottom stack + contact */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              borderTop: "1px solid rgba(245, 243, 239, 0.14)",
              paddingTop: "22px",
            }}
          >
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {["Next.js", "TypeScript", "React Native", "Convex", "Node.js"].map(
                (tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: 16,
                      fontWeight: 600,
                      color: "#F5F3EF",
                      backgroundColor: "rgba(245, 243, 239, 0.08)",
                      border: "1px solid rgba(245, 243, 239, 0.16)",
                      borderRadius: "9999px",
                      padding: "6px 16px",
                    }}
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
            <span style={{ fontSize: 17, color: "#8E8780" }}>
              dozie-portfolio-one.vercel.app · github.com/chiedozie2468
            </span>
          </div>
        </div>

        {/* Right Portrait Column */}
        {portraitSrc && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              width: "36%",
              height: "100%",
              paddingRight: "24px",
              position: "relative",
              zIndex: 10,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portraitSrc}
              alt="Chiedozie Onyekwelu"
              width={420}
              height={580}
              style={{
                width: "100%",
                height: "92%",
                objectFit: "contain",
                objectPosition: "bottom center",
              }}
            />
          </div>
        )}
      </div>
    ),
    {
      ...size,
    }
  );
}
