import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 192,
  height: 192,
};
export const contentType = "image/png";

async function loadAvatarDataUrl(): Promise<string | null> {
  try {
    const file = await readFile(join(process.cwd(), "public/me/nav-avatar.png"));
    return `data:image/png;base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function Icon() {
  const avatarSrc = await loadAvatarDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      >
        <div
          style={{
            width: "184px",
            height: "184px",
            borderRadius: "50%",
            overflow: "hidden",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            backgroundColor: "#100E0D",
            backgroundImage:
              "radial-gradient(circle at 50% 42%, rgba(232, 107, 44, 0.42) 0%, rgba(16, 14, 13, 1) 76%)",
            border: "6px solid #E86B2C",
          }}
        >
          {avatarSrc ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={avatarSrc}
              alt="Chiedozie Onyekwelu"
              width={176}
              height={176}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
              }}
            />
          ) : (
            <span
              style={{
                fontSize: 96,
                fontWeight: 800,
                color: "#F5F3EF",
              }}
            >
              C
            </span>
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
