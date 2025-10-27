/** @type {import('tailwindcss').Config} */
const {nextui} = require("@nextui-org/react");
module.exports = {
  content: [
      "./src/**/*.{tsx,ts,jsx}",
      "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'unimar-blue': '#0D4D98',
        'light-gray': '#e8e8e8',
        'white-gray': '#F3F4F6',
        'semi-gray': '#989898',
        'gray': '#413D3C',
        'super-light-gray': '#F8FAFC',
        'unimar-secondary': '#0EA5E9',
        'unimar-third': '#475569',
        'unimar-action': '#38BDF8',
        'unimar-action-light': '#ace4fd',
        'unimar-alternative': '#1639FA',
      },
      padding: {
        'p-10': 'padding: 2.5rem'
      },
      backgroundImage: {
          'section': "url('/welcome-image.webp')"
      },
      keyframes: {
        spin: {
          '0%': {transform: 'rotate(0deg)'},
          '100%': {transform: 'rotate(360deg)'},
        }
      },
      animation: {
        'spin': 'spin 1s linear infinite',
      },
    },
  },
  darkMode: "class",
  plugins: [nextui()],
}

