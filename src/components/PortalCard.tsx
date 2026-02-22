"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const MSG = "Hey! Could you please review a document for me?";

export default function PortalCard({ delay, dark }: { delay: number; dark: boolean }) {
  const [text, setText] = useState("");
  const [go, setGo] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setGo(true), (delay + 1) * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!go) return;
    let i = 0;
    const iv = setInterval(() => {
      i++; setText(MSG.slice(0, i));
      if (i >= MSG.length) clearInterval(iv);
    }, 30);
    return () => clearInterval(iv);
  }, [go]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, y: -20 }}
      animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
      transition={{
        opacity: { delay, duration: 0.5 },
        x: { delay, duration: 0.7, type: "spring", stiffness: 60, damping: 15 },
        y: { delay: delay + 0.7, duration: 5.5, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={{ scale: 1.04 }}
      style={{
        position: "absolute",
        top: "57%", left: "46%",
        width: "350px",
        background: dark ? "rgba(100,105,180,0.35)" : "#838cd6d9",
        backdropFilter: "blur(8px)",
        borderRadius: "999px",
        padding: "6px 14px 6px 14px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        rotate: "3deg",
        cursor: "pointer",
      }}
    >
      <div style={{ width: 4, height: 40, borderRadius: 999, background: "#D4731A", flexShrink: 0 }} />
      <div style={{
        width: 45, height: 46, borderRadius: "50%",
        background: "linear-gradient(135deg,#d4a574,#c68642)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "24px", flexShrink: 0,
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      }}>🧔🏾</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0, flex: 1 }}>
        <p style={{
          fontWeight: 700, fontSize: "14px",
          color: dark ? "#fff" : "#1E1D2E",
          whiteSpace: "nowrap", margin: 0,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}>John Doe — Portal</p>
        <p style={{
          fontSize: "12px",
          color: dark ? "rgba(255,255,255,0.7)" : "#4A4A6A",
          lineHeight: 1.5, margin: 0,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical" as const,
          overflow: "hidden",
        }}>
          {text}
          {go && text.length < MSG.length && (
            <span style={{ display: "inline-block", width: 2, height: 10, background: "#3B55E6", marginLeft: 2, verticalAlign: "middle" }} />
          )}
        </p>
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          <span style={{ fontSize: "11px", color: "#7B7FAA", fontFamily: "monospace" }}>MAT-2233</span>
          <span style={{ fontSize: "11px", color: "#9999BB" }}>– 2 h ago</span>
        </div>
      </div>
    </motion.div>
  );
}