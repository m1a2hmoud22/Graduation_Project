/** All brand colors live here. Change them once and every page updates. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B3C49',   // buttons, headings (deep petrol)
          blue: '#0B7480',   // links, focus ring (clinical teal)
          cyan: '#0B7480',   // accents
          from: '#F3F7F8',   // page background / soft surfaces
          to: '#E1ECEE',     // hover state of soft surfaces
        },
        ink: { DEFAULT: '#12262D', soft: '#566B74' },
        line: '#DCE6E9',
        danger: '#C62828',
        success: '#15803D',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 60, 73, 0.04), 0 10px 24px -14px rgba(11, 60, 73, 0.18)',
      },
    },
  },
  plugins: [],
}
