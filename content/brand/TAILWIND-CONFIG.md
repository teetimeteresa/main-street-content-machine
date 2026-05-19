/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          // Primary Brand Colors
          amber: '#D97706',      // Warmth, Energy, Highlights
          terracotta: '#C2410C', // Action, Primary Buttons, Vitality
          cream: '#FFF7ED',      // Main Background, Softness
          navy: '#1E293B',       // Primary Text, Headers, Professionalism
          
          // Secondary / Accent Colors
          sage: '#606C38',       // Success messages, Growth accents
          earth: '#BC6C25',      // Secondary buttons, Borders
          charcoal: '#334155',   // Subtitles, Secondary text
        },
      },
      fontFamily: {
        // Headings: Plus Jakarta Sans (or Inter as fallback)
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        // Body: Inter or standard system sans
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'brand': '0.75rem',      // Soft, rounded corners for a friendly feel
      },
      boxShadow: {
        'brand-soft': '0 4px 20px -2px rgba(194, 65, 12, 0.1)', // Subtle terracotta-tinted shadow
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(to bottom right, #FFF7ED, #FFEDD5)', // Cream to Light Orange
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
