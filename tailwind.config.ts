import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#3B55E6",
          orange: "#D4731A",
          dark: "#2A2A3D",
          darkcard: "#2D2B3D",
          lavender: "#C8CCF0",
          bg: "#EBEBF3",
          subtext: "#7B7FA8",
        },
      },
      keyframes: {
        float1: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        float2: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-7px)" },
        },
        float3: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-13px)" },
        },
        blobpulse: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
      },
      animation: {
        float1: "float1 4s ease-in-out infinite",
        float2: "float2 5.5s ease-in-out infinite",
        float3: "float3 3.8s ease-in-out infinite",
        blobpulse: "blobpulse 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;