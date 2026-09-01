import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

const logoBase64 = readFileSync(
  join(process.cwd(), "public", "logo-mark-square.png")
).toString("base64");

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
        }}
      >
        <img
          src={`data:image/png;base64,${logoBase64}`}
          width={64}
          height={64}
          alt=""
        />
      </div>
    ),
    { ...size }
  );
}
