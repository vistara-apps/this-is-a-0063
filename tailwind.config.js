/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(270, 95%, 65%)",
        accent: "hsl(330, 100%, 60%)",
        bg: "hsl(240, 20%, 8%)",
        surface: "hsl(240, 15%, 12%)",
        surfaceGlass: "hsla(240, 15%, 18%, 0.6)",
        text: "hsl(0, 0%, 98%)",
        textMuted: "hsl(240, 5%, 65%)",
        success: "hsl(142, 71%, 45%)",
        warning: "hsl(38, 92%, 50%)",
        waveform: "hsl(270, 95%, 75%)",
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 32px hsla(270, 95%, 20%, 0.3)',
        'glow': '0 0 24px hsla(270, 95%, 65%, 0.4)',
        'waveform': '0 4px 16px hsla(270, 95%, 50%, 0.2)',
      },
      animation: {
        'pulse-glow': 'pulse 1.5s ease-in-out infinite',
        'waveform-draw': 'draw 0.8s ease-out',
      },
    },
  },
  plugins: [],
}