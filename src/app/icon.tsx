import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#3D5AF6",
          borderRadius: 16,
        }}
      >
        <svg viewBox="0 0 64 64" width="64" height="64">
          <path
            d="M40.4 24.0 A13 13 0 1 0 23.6 24.0"
            stroke="#F5F6FB"
            strokeWidth="7.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="40.5" cy="25.5" r="3.4" fill="#F5F6FB" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
