"use client";

export default function Blob({ w, h, top, left, right, bottom, rotate, opacity = 1, dark }: {
  w: number; h: number; top?: string | number; left?: string | number;
  right?: string | number; bottom?: string | number;
  rotate: number; opacity?: number; dark: boolean;
}) {
  return (
    <div style={{
      position: "absolute",
      width: w, height: h,
      top, left, right, bottom,
      borderRadius: "999px",
      background: dark
        ? `rgba(80,85,140,${opacity * 0.5})`
        : `rgba(195,200,230,${opacity})`,
      transform: `rotate(${rotate}deg)`,
      transition: "background 0.4s ease",
    }} />
  );
}