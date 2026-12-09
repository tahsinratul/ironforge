import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#f97316",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 5,
              height: 14,
              background: "#090909",
              borderRadius: 1,
            }}
          />
          <div
            style={{
              width: 3,
              height: 10,
              background: "#090909",
              marginLeft: 1,
            }}
          />
          <div
            style={{
              width: 12,
              height: 4,
              background: "#090909",
              borderRadius: 1,
            }}
          />
          <div
            style={{
              width: 3,
              height: 10,
              background: "#090909",
            }}
          />
          <div
            style={{
              width: 5,
              height: 14,
              background: "#090909",
              borderRadius: 1,
              marginLeft: 1,
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
