/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#0A0A14',
        violet: {
          aura: '#7B61FF',
          glow: '#9D8AFF',
        },
        ghost: '#F0EFF4',
        graphite: '#18181B',
      },
      fontFamily: {
        sans: ['"Times New Roman"', 'Times', 'serif'],
        serif: ['"Times New Roman"', 'Times', 'serif'],
        mono: ['"Times New Roman"', 'Times', 'serif'],
      },
      boxShadow: {
        'aura-sm': '0 0 24px -6px rgba(123, 97, 255, 0.35)',
        'aura-md': '0 0 40px -8px rgba(123, 97, 255, 0.45)',
        'aura-lg': '0 0 70px -12px rgba(123, 97, 255, 0.55)',
      },
    },
  },
  plugins: [],
}
