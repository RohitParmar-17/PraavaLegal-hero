"use client";
import { motion } from "framer-motion";

export default function Pill({ bg, icon, label, rotate, delay, initX = 60, initY = -30,
  floatDur = 4, floatAmt = 10, iconBg = "rgba(255,255,255,0.20)",
  labelColor = "#fff", style }: {
  bg: string; icon: React.ReactNode; label: string;
  rotate: number; delay: number; initX?: number; initY?: number;
  floatDur?: number; floatAmt?: number;
  iconBg?: string; labelColor?: string;
  style: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: initX, y: initY }}
      animate={{ opacity: 1, x: 0, y: [0, -floatAmt, 0] }}
      transition={{
        opacity: { delay, duration: 0.5 },
        x: { delay, duration: 0.7, type: "spring", stiffness: 60, damping: 15 },
        y: { delay: delay + 0.7, duration: floatDur, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={{ scale: 1.05 }}
      style={{
        position: "absolute",
        display: "flex", alignItems: "center", gap: "14px",
        padding: "0 30px 0 10px",
        height: "78px",
        borderRadius: "999px",
        background: bg,
        boxShadow: "0 14px 50px rgba(0,0,0,0.22)",
        rotate: `${rotate}deg`,
        cursor: "pointer",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <div style={{
        width: 54, height: 54, borderRadius: "50%",
        background: iconBg,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
      }}>
        {icon}
      </div>
      <span style={{
        color: labelColor,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 700, fontSize: "24px", letterSpacing: "-0.2px",
      }}>
        {label}
      </span>
    </motion.div>
  );
}