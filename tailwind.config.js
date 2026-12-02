/** All brand colors live here. Change them once and every page updates. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#092759',   // buttons, headings
          blue: '#1D4ED8',   // links, focus ring
          cyan: '#0891B2',   // accents
          from: '#EDF6FD',   // background gradient start
          to: '#CEDFF9',     // background gradient end
        },
        ink: { DEFAULT: '#0F172A', soft: '#64748B' },
        danger: '#DC2626',
        success: '#16A34A',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
