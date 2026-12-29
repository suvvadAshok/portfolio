import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141413",
          color: "#FAF9F6",
          borderRadius: 8,
          fontSize: 18,
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        <span>S</span>
        <div
          style={{
            position: "absolute",
            top: 6,
            right: 6,
            width: 5,
            height: 5,
            borderRadius: 99,
            background: "#3B82F6",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
