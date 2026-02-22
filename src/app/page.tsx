// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import { useEffect, useState } from "react";
// import { Receipt, Gavel, CheckSquare, FileText, Moon, Sun } from "lucide-react";

// /* ── THEME HOOK ───────────────────────────────────────── */
// function useTheme() {
//   const [dark, setDark] = useState(false);
//   useEffect(() => {
//     if (localStorage.getItem("theme") === "dark") setDark(true);
//   }, []);
//   const toggle = () => {
//     setDark(d => {
//       const next = !d;
//       localStorage.setItem("theme", next ? "dark" : "light");
//       return next;
//     });
//   };
//   return { dark, toggle };
// }

// /* ── THEME TOGGLE ─────────────────────────────────────── */
// function ThemeToggle({ dark, toggle }: { dark: boolean; toggle: () => void }) {
//   return (
//     <motion.button
//       onClick={toggle}
//       whileHover={{ scale: 1.1 }}
//       whileTap={{ scale: 0.93 }}
//       style={{
//         position: "fixed", top: 18, right: 18, zIndex: 100,
//         width: 42, height: 42, borderRadius: "50%",
//         background: dark ? "#2A2A3D" : "#fff",
//         border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"}`,
//         display: "flex", alignItems: "center", justifyContent: "center",
//         cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
//         color: dark ? "#fff" : "#1E1D2E",
//       }}
//     >
//       <AnimatePresence mode="wait">
//         {dark
//           ? <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><Sun size={16} /></motion.div>
//           : <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Moon size={16} /></motion.div>
//         }
//       </AnimatePresence>
//     </motion.button>
//   );
// }

// /* ── PILL ─────────────────────────────────────────────── */
// function Pill({ bg, icon, label, rotate, delay, initX = 60, initY = -30,
//   floatDur = 4, floatAmt = 10, iconBg = "rgba(255,255,255,0.20)",
//   labelColor = "#fff", style }: {
//   bg: string; icon: React.ReactNode; label: string;
//   rotate: number; delay: number; initX?: number; initY?: number;
//   floatDur?: number; floatAmt?: number;
//   iconBg?: string;
//   labelColor?: string;
//   style: React.CSSProperties;
// }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, x: initX, y: initY }}
//       animate={{ opacity: 1, x: 0, y: [0, -floatAmt, 0] }}
//       transition={{
//         opacity: { delay, duration: 0.5 },
//         x: { delay, duration: 0.7, type: "spring", stiffness: 60, damping: 15 },
//         y: { delay: delay + 0.7, duration: floatDur, repeat: Infinity, ease: "easeInOut" },
//       }}
//       whileHover={{ scale: 1.05 }}
//       style={{
//         position: "absolute",
//         display: "flex", alignItems: "center", gap: "14px",
//         padding: "0 30px 0 10px",
//         height: "78px",
//         borderRadius: "999px",
//         background: bg,
//         boxShadow: "0 14px 50px rgba(0,0,0,0.22)",
//         rotate: `${rotate}deg`,
//         cursor: "pointer",
//         whiteSpace: "nowrap",
//         ...style,
//       }}
//     >
//       <div style={{
//         width: 54, height: 54, borderRadius: "50%",
//         background: iconBg,
//         display: "flex", alignItems: "center", justifyContent: "center",
//         flexShrink: 0,
//       }}>
//         {icon}
//       </div>
//       <span style={{
//         color: labelColor,
//         fontFamily: "'Plus Jakarta Sans', sans-serif",
//         fontWeight: 700, fontSize: "24px", letterSpacing: "-0.2px",
//       }}>
//         {label}
//       </span>
//     </motion.div>
//   );
// }

// /* ── PORTAL CARD ──────────────────────────────────────── */

// const MSG = "Hey! Could you please review a document for me?";
// function PortalCard({ delay, dark }: { delay: number; dark: boolean }) {
//   const [text, setText] = useState("");
//   const [go, setGo] = useState(false);
//   useEffect(() => {
//     const t = setTimeout(() => setGo(true), (delay + 1) * 1000);
//     return () => clearTimeout(t);
//   }, [delay]);
//   useEffect(() => {
//     if (!go) return;
//     let i = 0;
//     const iv = setInterval(() => {
//       i++; setText(MSG.slice(0, i));
//       if (i >= MSG.length) clearInterval(iv);
//     }, 30);
//     return () => clearInterval(iv);
//   }, [go]);

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: 60, y: -20 }}
//       animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
//       transition={{
//         opacity: { delay, duration: 0.5 },
//         x: { delay, duration: 0.7, type: "spring", stiffness: 60, damping: 15 },
//         y: { delay: delay + 0.7, duration: 5.5, repeat: Infinity, ease: "easeInOut" },
//       }}
//       whileHover={{ scale: 1.04 }}
//       style={{
//         position: "absolute",
//         top: "58%", left: "46%",       /* SAME as before */
//         width: "340px",                 /* SAME as before */
//         background: dark ? "rgba(100,105,180,0.35)" : "rgba(140, 150, 225, 0.82)",
//         backdropFilter: "blur(8px)",
//         borderRadius: "999px",           /* CHANGED: rect not pill */
//         padding: "8px 14px 8px 14px",
//         boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
//         display: "flex",
//         alignItems: "center",
//         gap: "10px",
//         rotate: "3deg",                 /* SAME as before */
//         cursor: "pointer",
//       }}
//     >
//       {/* Orange bar — taller for rect card */}
//       <div style={{
//         width: 4, height: 40, borderRadius: 999,
//         background: "#D4731A", flexShrink: 0,
//       }} />

//       {/* Avatar — emoji face like original */}
//       <div style={{
//         width: 44, height: 44, borderRadius: "50%",
//         background: "linear-gradient(135deg,#d4a574,#c68642)",
//         display: "flex", alignItems: "center", justifyContent: "center",
//         fontSize: "22px", flexShrink: 0,
//         boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
//       }}>🧔🏾</div>

//       {/* Content */}
//       <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0, flex: 1 }}>
//         <p style={{
//           fontWeight: 700, fontSize: "13px",
//           color: dark ? "#fff" : "#1E1D2E",
//           whiteSpace: "nowrap",
//           fontFamily: "'Plus Jakarta Sans', sans-serif",
//           margin: 0,
//         }}>
//           John Doe — Portal
//         </p>
//         <p style={{
//           fontSize: "11px",
//           color: dark ? "rgba(255,255,255,0.7)" : "#4A4A6A",
//           lineHeight: 1.5,
//           fontFamily: "'Plus Jakarta Sans', sans-serif",
//           margin: 0,
//           display: "-webkit-box",
//           WebkitLineClamp: 2,
//           WebkitBoxOrient: "vertical" as const,
//           overflow: "hidden",
//         }}>
//           {text}
//           {go && text.length < MSG.length && (
//             <span style={{
//               display: "inline-block", width: 2, height: 10,
//               background: "#3B55E6", marginLeft: 2, verticalAlign: "middle",
//             }} />
//           )}
//         </p>
//         <div style={{ display: "flex", gap: 4 }}>
//           <span style={{ fontSize: "10px", color: "#7B7FAA", fontFamily: "monospace" }}>MAT-2233</span>
//           <span style={{ fontSize: "10px", color: "#9999BB" }}>– 2 h ago</span>
//         </div>
//       </div>
//     </motion.div>
//   );
// }


// /* ── BLOB ─────────────────────────────────────────────── */
// function Blob({ w, h, top, left, right, bottom, rotate, opacity = 1, dark }: {
//   w: number; h: number; top?: string | number; left?: string | number;
//   right?: string | number; bottom?: string | number;
//   rotate: number; opacity?: number; dark: boolean;
// }) {
//   return (
//     <div style={{
//       position: "absolute",
//       width: w, height: h,
//       top, left, right, bottom,
//       borderRadius: "999px",
//       background: dark
//         ? `rgba(80,85,140,${opacity * 0.5})`
//         : `rgba(195,200,230,${opacity})`,
//       transform: `rotate(${rotate}deg)`,
//       transition: "background 0.4s ease",
//     }} />
//   );
// }

// /* ── PAGE ─────────────────────────────────────────────── */
// export default function Home() {
//   const { dark, toggle } = useTheme();

//   const BG = dark ? "#0D0D1A" : "#EAEBF3";
//   const H1_LIGHT = dark ? "rgba(180,182,210,0.85)" : "#6B6B8D";
//   const H1_BOLD = dark ? "#FFFFFF" : "#68667a";
//   const SUB = dark ? "rgba(160,163,200,0.8)" : "#0f22e5";

//   return (
//     <div style={{
//       width: "100vw", height: "100vh", overflow: "hidden",
//       background: BG, position: "relative",
//       fontFamily: "'Plus Jakarta Sans', sans-serif",
//       transition: "background 0.4s ease",
//     }}>
//       <ThemeToggle dark={dark} toggle={toggle} />

//       {/* ── BLOBS ── */}
//       {/* RIGHT — 3 stacked horizontal pills, top-right */}
//       <Blob dark={dark} w={220} h={80} top={110}  right={-30} rotate={4}  opacity={0.65} />
//       <Blob dark={dark} w={350} h={80} top={210}  right={-30} rotate={0}  opacity={0.50} />
//       <Blob dark={dark} w={280} h={80} top={310}  right={-30} rotate={0}  opacity={0.50} />

//       {/* LEFT — 3 pills stacked, lower half */}
//       <Blob dark={dark} w={150} h={80} top={"45%"} left={-30} rotate={-5} opacity={0.60} />
//       <Blob dark={dark} w={270} h={80} top={"60%"} left={-30} rotate={0}  opacity={0.55} />
//       <Blob dark={dark} w={450} h={80} top={"75%"} left={-30} rotate={0}  opacity={0.50} />

//       {/* ── TEXT ── */}
// <motion.div
//   initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//   transition={{ delay: 0.05, duration: 0.55 }}
//   style={{
//     position: "absolute",
//     top: "9%", left: "13%",
//     // width: "38%", zIndex: 10,
//     width: "clamp(280px, 85%, 600px)", zIndex: 10,
//   }}
// >
//   <h1 style={{ margin: 0, fontWeight: 400, fontSize: "clamp(28px, 4vw, 60px)", lineHeight: 1.1, color: H1_LIGHT, letterSpacing: "-0.5px", transition: "color 0.4s" }}>
//     A single platform to
//   </h1>
//   <h1 style={{ margin: 0, fontSize: "clamp(28px, 4vw, 60px)", lineHeight: 1.1, letterSpacing: "-0.5px", transition: "color 0.4s" }}>
//     <strong style={{ fontWeight: 800, color: H1_BOLD }}>manage </strong>
//     <span style={{ fontWeight: 400, color: H1_LIGHT }}>every part of</span>
//   </h1>
//   <h1 style={{ margin: 0, fontSize: "clamp(28px, 4vw, 60px)", lineHeight: 1.1, letterSpacing: "-0.5px", transition: "color 0.4s" }}>
//     <span style={{ fontWeight: 400, color: H1_LIGHT }}>your </span>
//     <strong style={{ fontWeight: 800, color: H1_BOLD }}>legal work</strong>
//   </h1>

//   <p style={{
//     marginTop: "18px", fontSize: "clamp(12px, 1.2vw, 16px)",
//     color: SUB, lineHeight: 1.7, maxWidth: "370px",
//     transition: "color 0.4s",
//   }}>
//     Track matters, coordinate schedules, manage clients, centralize
//     documents, and handle communication – all in one system.
//   </p>
// </motion.div>

//       {/* ── DESKTOP PILLS ── */}
//       <div className="pills-desktop">

//         {/* BILLING */}
//         <Pill
//           bg="#3B55E6"
//           icon={<Receipt size={26} color="#fff" />}
//           iconBg="rgba(255,255,255,0.20)"
//           label="Billing"
//           rotate={13} delay={0.3} initX={140} initY={-50}
//           floatDur={4} floatAmt={10}
//           style={{ width: "380px", left: "48%", top: "43%" }}
//         />

//         {/* MATTERS */}
//         <Pill
//           bg="#D4731A"
//           icon={<Gavel size={26} color="#fff" />}
//           iconBg="rgba(255,255,255,0.20)"
//           label="Matters"
//           rotate={-10} delay={0.5} initX={-120} initY={-20}
//           floatDur={5.5} floatAmt={8}
//           style={{ width: "300px", left: "22%", top: "59%" }}
//         />

//         {/* PORTAL CARD */}
//         <PortalCard delay={0.65} dark={dark} />

//         {/* TASKS — orange icon */}
//         <Pill
//           bg="#2D2B3D"
//           icon={<CheckSquare size={26} color="#D4731A" />}
//           iconBg="rgba(212,115,26,0.20)"
//           label="Tasks"
//           labelColor="#D4731A"
//           rotate={0} delay={0.85} initX={-80} initY={80}
//           floatDur={3.8} floatAmt={12}
//           style={{ width: "340px", left: "34%", top: "74%" }}
//         />

//         {/* DOCUMENTS — orange icon */}
//         <Pill
//           bg="#2D2B3D"
//           icon={<FileText size={26} color="#D4731A" />}
//           iconBg="rgba(212,115,26,0.20)"
//           label="Documents"
//           labelColor="#D4731A"
//           rotate={-10} delay={1.0} initX={120} initY={80}
//           floatDur={4.5} floatAmt={9}
//           style={{ width: "370px", right: "15%", top: "72%" }}
//         />

//         {/* Dots */}
        
//       </div>

//       {/* ── MOBILE PILLS ── */}
//       <div className="pills-mobile">
//         {[
//           { bg: "#3B55E6", label: "Billing",   icon: <Receipt size={20} color="#fff" />,    iconBg: "rgba(255,255,255,0.20)" },
//           { bg: "#D4731A", label: "Matters",   icon: <Gavel size={20} color="#fff" />,      iconBg: "rgba(255,255,255,0.20)" },
//           { bg: "#2D2B3D", label: "Tasks",     icon: <CheckSquare size={20} color="#D4731A" />, iconBg: "rgba(212,115,26,0.20)" },
//           { bg: "#2D2B3D", label: "Documents", icon: <FileText size={20} color="#D4731A" />,    iconBg: "rgba(212,115,26,0.20)" },
//         ].map((p, i) => (
//           <motion.div key={p.label}
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.3 + i * 0.1 }}
//             style={{
//               display: "flex", alignItems: "center", gap: "10px",
//               background: p.bg, borderRadius: "999px",
//               padding: "8px 22px 8px 8px", height: "52px",
//               boxShadow: "0 6px 20px rgba(0,0,0,0.18)",
//             }}
//           >
//             <div style={{
//               width: 36, height: 36, borderRadius: "50%",
//               background: p.iconBg,
//               display: "flex", alignItems: "center", justifyContent: "center",
//             }}>
//               {p.icon}
//             </div>
//             <span style={{ color: "#fff", fontWeight: 700, fontSize: "16px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
//               {p.label}
//             </span>
//           </motion.div>
//         ))}
//       </div>

//     </div>
//   );
// }

"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Receipt, Gavel, CheckSquare, FileText } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import Blob from "@/components/Blob";
import Pill from "@/components/Pill";
import PortalCard from "@/components/PortalCard";

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") setDark(true);
  }, []);
  const toggle = () => {
    setDark(d => {
      const next = !d;
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };
  return { dark, toggle };
}

export default function Home() {
  const { dark, toggle } = useTheme();

  const BG       = dark ? "#0D0D1A" : "#EAEBF3";
  const H1_LIGHT = dark ? "rgba(180,182,210,0.85)" : "#6B6B8D";
  const H1_BOLD  = dark ? "#FFFFFF" : "#68667a";
  const SUB      = dark ? "rgba(160,163,200,0.8)" : "#0f22e5";

  return (
    <div style={{
      width: "100vw", height: "100vh", overflow: "hidden",
      background: BG, position: "relative",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      transition: "background 0.4s ease",
    }}>
      <ThemeToggle dark={dark} toggle={toggle} />

      {/* BLOBS */}
      <Blob dark={dark} w={220} h={80} top={110}   right={-30} rotate={4}  opacity={0.65} />
      <Blob dark={dark} w={350} h={80} top={210}   right={-30} rotate={0}  opacity={0.50} />
      <Blob dark={dark} w={280} h={80} top={310}   right={-30} rotate={0}  opacity={0.50} />
      <Blob dark={dark} w={150} h={80} top={"45%"} left={-30}  rotate={-5} opacity={0.60} />
      <Blob dark={dark} w={270} h={80} top={"60%"} left={-30}  rotate={0}  opacity={0.55} />
      <Blob dark={dark} w={450} h={80} top={"75%"} left={-30}  rotate={0}  opacity={0.50} />

      {/* TEXT */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.55 }}
        style={{ position: "absolute", top: "9%", left: "13%", width: "clamp(280px, 85%, 600px)", zIndex: 10 }}
      >
        <h1 style={{ margin: 0, fontWeight: 400, fontSize: "clamp(28px, 4vw, 60px)", lineHeight: 1.1, color: H1_LIGHT, letterSpacing: "-0.5px", transition: "color 0.4s" }}>
          A single platform to
        </h1>
        <h1 style={{ margin: 0, fontSize: "clamp(28px, 4vw, 60px)", lineHeight: 1.1, letterSpacing: "-0.5px", transition: "color 0.4s" }}>
          <strong style={{ fontWeight: 800, color: H1_BOLD }}>manage </strong>
          <span style={{ fontWeight: 400, color: H1_LIGHT }}>every part of</span>
        </h1>
        <h1 style={{ margin: 0, fontSize: "clamp(28px, 4vw, 60px)", lineHeight: 1.1, letterSpacing: "-0.5px", transition: "color 0.4s" }}>
          <span style={{ fontWeight: 400, color: H1_LIGHT }}>your </span>
          <strong style={{ fontWeight: 800, color: H1_BOLD }}>legal work</strong>
        </h1>
        <p style={{ marginTop: "18px", fontSize: "clamp(12px, 1.2vw, 16px)", color: SUB, lineHeight: 1.7, maxWidth: "370px", transition: "color 0.4s" }}>
          Track matters, coordinate schedules, manage clients, centralize
          documents, and handle communication – all in one system.
        </p>
      </motion.div>

      {/* DESKTOP PILLS */}
      <div className="pills-desktop">
        <Pill bg="#3B55E6" icon={<Receipt size={26} color="#fff" />} iconBg="rgba(255,255,255,0.20)"
          label="Billing" rotate={13} delay={0.3} initX={140} initY={-50}
          floatDur={4} floatAmt={10} style={{ width: "380px", left: "48%", top: "42%" }} />

        <Pill bg="#D4731A" icon={<Gavel size={26} color="#fff" />} iconBg="rgba(255,255,255,0.20)"
          label="Matters" rotate={-10} delay={0.5} initX={-120} initY={-20}
          floatDur={5.5} floatAmt={8} style={{ width: "300px", left: "22%", top: "59%" }} />

        <PortalCard delay={0.65} dark={dark} />

        <Pill bg="#2D2B3D" icon={<CheckSquare size={26} color="#D4731A" />} iconBg="rgba(212,115,26,0.20)"
          label="Tasks" labelColor="#D4731A" rotate={0} delay={0.85} initX={-80} initY={80}
          floatDur={3.8} floatAmt={12} style={{ width: "340px", left: "34%", top: "74%" }} />

        <Pill bg="#2D2B3D" icon={<FileText size={26} color="#D4731A" />} iconBg="rgba(212,115,26,0.20)"
          label="Documents" labelColor="#D4731A" rotate={-10} delay={1.0} initX={120} initY={80}
          floatDur={4.5} floatAmt={9} style={{ width: "370px", right: "15%", top: "72%" }} />
      </div>

      {/* MOBILE PILLS */}
      <div className="pills-mobile">
        {[
          { bg: "#3B55E6", label: "Billing",   icon: <Receipt size={20} color="#fff" />,        iconBg: "rgba(255,255,255,0.20)", lc: "#fff" },
          { bg: "#D4731A", label: "Matters",   icon: <Gavel size={20} color="#fff" />,          iconBg: "rgba(255,255,255,0.20)", lc: "#fff" },
          { bg: "#2D2B3D", label: "Tasks",     icon: <CheckSquare size={20} color="#D4731A" />, iconBg: "rgba(212,115,26,0.20)",  lc: "#D4731A" },
          { bg: "#2D2B3D", label: "Documents", icon: <FileText size={20} color="#D4731A" />,    iconBg: "rgba(212,115,26,0.20)",  lc: "#D4731A" },
        ].map((p, i) => (
          <motion.div key={p.label}
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            style={{
              display: "flex", alignItems: "center", gap: "10px",
              background: p.bg, borderRadius: "999px",
              padding: "8px 22px 8px 8px", height: "52px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.18)",
            }}
          >
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: p.iconBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {p.icon}
            </div>
            <span style={{ color: p.lc, fontWeight: 700, fontSize: "16px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {p.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}