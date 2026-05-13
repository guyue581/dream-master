/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 中国古典配色
        'ancient-gold': '#D4AF37',
        'ancient-dark-gold': '#B8860B',
        'ancient-purple': '#2D1B4E',
        'ancient-deep-purple': '#1A0F2E',
        'ancient-red': '#8B0000',
        'ancient-crimson': '#DC143C',
        'ancient-black': '#0D0D0D',
        'ancient-cream': '#F5E6D3',
        'ancient-paper': '#F4ECD8',
      },
      fontFamily: {
        'chinese': ['"SimSun"', '"STSong"', 'serif'],
        'chinese-modern': ['"Microsoft YaHei"', 'sans-serif'],
      },
      backgroundImage: {
        'ancient-pattern': "url('/patterns/bamboo.png')",
        'mystical-gradient': 'linear-gradient(135deg, #1A0F2E 0%, #2D1B4E 50%, #1A0F2E 100%)',
      },
      boxShadow: {
        'ancient': '0 0 20px rgba(212, 175, 55, 0.3), inset 0 0 20px rgba(0, 0, 0, 0.5)',
        'ancient-glow': '0 0 30px rgba(212, 175, 55, 0.5)',
      }
    },
  },
  plugins: [],
}
