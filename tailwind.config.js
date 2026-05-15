/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cyan: { DEFAULT: 'hsl(180, 100%, 55%)' },
        purple: { DEFAULT: 'hsl(260, 100%, 65%)' },
        magenta: { DEFAULT: 'hsl(300, 100%, 70%)' },
        holo: { DEFAULT: 'hsl(200, 100%, 70%)' },
        glass: 'rgba(255, 255, 255, 0.08)',
        teal: { DEFAULT: 'hsl(170,100%,55%)' },
        amber: { DEFAULT: 'hsl(45,100%,55%)' },
        alert: { DEFAULT: 'hsl(0, 100%, 60%)' },
      },
      backdropBlur: { xs: '2px', sm: '4px', md: '8px', lg: '12px' },
      borderRadius: { '4xl': '2rem' },
      boxShadow: {
        neon: '0 0 10px rgba(0,255,255,0.7), 0 0 20px rgba(0,255,255,0.5)',
        neonPurple: '0 0 10px rgba(138,43,226,0.8), 0 0 20px rgba(138,43,226,0.5)',
        neonMagenta: '0 0 10px rgba(255,0,255,0.8), 0 0 20px rgba(255,0,255,0.5)',
        neonAlert: '0 0 10px rgba(255,0,0,0.8), 0 0 20px rgba(255,0,0,0.5)',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.glow-ring-cyan': { boxShadow: '0 0 10px #00ffff, 0 0 20px #00ffff' },
        '.glow-ring-teal': { boxShadow: '0 0 10px #00ffcc, 0 0 20px #00ffcc' },
        '.glow-ring-amber': { boxShadow: '0 0 10px #ffbf00, 0 0 20px #ffbf00' },
        '.glow-ring-alert': { boxShadow: '0 0 10px #ff0000, 0 0 20px #ff0000' },
        '.glass': { 
            backgroundColor: 'rgba(255, 255, 255, 0.05)', 
            backdropFilter: 'blur(8px)', 
            borderRadius: '1rem', 
            border: '1px solid rgba(255, 255, 255, 0.1)' 
        }
      };
      addUtilities(newUtilities, ['responsive', 'hover']);
    },
  ],
};
