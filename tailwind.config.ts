import type { Config } from "tailwindcss";

// DESIGN.md (Pinterest 디자인 시스템) 토큰을 매핑한다.
// 1차 CTA에만 primary(Pinterest Red)를 사용하고, 표면은 따뜻한 크림 톤을 기본으로 한다.
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#e60023", pressed: "#cc001f" },
        canvas: "#ffffff",
        surface: { soft: "#fbfbf9", card: "#f6f6f3", dark: "#262622" },
        hairline: { DEFAULT: "#dadad3", soft: "#e5e5e0" },
        ink: { DEFAULT: "#000000", soft: "#211922" },
        body: "#33332e",
        mute: "#62625b",
        ash: "#91918c",
        stone: "#c8c8c1",
        error: { DEFAULT: "#9e0a0a", deep: "#cc001f" },
        success: { deep: "#103c25", pale: "#c7f0da" },
      },
      // DESIGN.md: 활성 radius는 16 / 32 / pill 세 값만 사용한다.
      borderRadius: {
        md: "16px",
        lg: "32px",
        full: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;
