import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: "#f97316",
          borderRadius: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 28,
              height: 78,
              background: "#090909",
              borderRadius: 6,
            }}
          />
          <div
            style={{
              width: 16,
              height: 56,
              background: "#090909",
              marginLeft: 6,
            }}
          />
          <div
            style={{
              width: 64,
              height: 20,
              background: "#090909",
              borderRadius: 6,
            }}
          />
          <div
            style={{
              width: 16,
              height: 56,
              background: "#090909",
            }}
          />
          <div
            style={{
              width: 28,
              height: 78,
              background: "#090909",
              borderRadius: 6,
              marginLeft: 6,
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
