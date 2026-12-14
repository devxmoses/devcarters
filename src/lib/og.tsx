import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

async function fonts() {
  const dir = join(process.cwd(), "assets/fonts");
  const [serif, mono] = await Promise.all([
    readFile(join(dir, "BricolageGrotesque-SemiBold.woff")),
    readFile(join(dir, "GeistMono-Regular.ttf")),
  ]);
  return [
    { name: "Display", data: serif, style: "normal" as const, weight: 600 as const },
    { name: "Mono", data: mono, style: "normal" as const, weight: 400 as const },
  ];
}

/** Shared social preview: editorial serif title, mono metadata, one accent. */
export async function renderOg({
  eyebrow,
  title,
  emphasis,
  footer,
}: {
  eyebrow: string;
  title: string;
  emphasis?: string;
  footer: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        color: "#141413",
        padding: "64px 72px",
        fontFamily: "Display",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 9,
              background: "#141413",
              display: "flex",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 9,
                right: 7,
                width: 9,
                height: 9,
                borderRadius: 9,
                background: "#d4461f",
              }}
            />
          </div>
          <span
            style={{ fontFamily: "Mono", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: "#5c5b55" }}
          >
            {eyebrow}
          </span>
        </div>
        <span style={{ fontFamily: "Mono", fontSize: 20, color: "#5c5b55" }}>{site.name}</span>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 66,
          lineHeight: 1.02,
          letterSpacing: -2.2,
          maxWidth: 1000,
        }}
      >
        <span>{title}</span>
        {emphasis && <span style={{ color: "#b13a17" }}>{emphasis}</span>}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1.5px solid #cbc8bd",
          paddingTop: 24,
          fontFamily: "Mono",
          fontSize: 20,
          color: "#5c5b55",
        }}
      >
        <span>{footer}</span>
        <span style={{ display: "flex", gap: 10 }}>
          <span style={{ width: 28, height: 8, background: "#d4461f", borderRadius: 2 }} />
          <span style={{ width: 52, height: 8, background: "#141413", borderRadius: 2 }} />
          <span style={{ width: 36, height: 8, background: "#1d7444", borderRadius: 2 }} />
        </span>
      </div>
    </div>,
    { ...ogSize, fonts: await fonts() },
  );
}
