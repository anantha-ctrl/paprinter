/** @type {import('tailwindcss').Config} */
// Palette taken from the PA Printers logo:
//   navy  – the "P"            (#1a1a62)
//   brand – the red "A"        (#d81e1e)
//   sun   – the yellow ribbon  (#f0c000)
//   sky   – the blue swoosh    (Tailwind's built-in sky-600 is a close match)
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef0fa',
          100: '#dde1f4',
          200: '#bcc3ea',
          300: '#8f9bd9',
          400: '#5f6fc4',
          500: '#3c4cab',
          600: '#2c3a92',
          700: '#232e78',
          800: '#1d2563',
          900: '#1a1a62',
          950: '#0e1035',
        },
        brand: {
          50: '#fef2f2',
          100: '#fde3e3',
          200: '#fbcccc',
          300: '#f7a3a3',
          400: '#f06b6b',
          500: '#e53b3b',
          600: '#d21f1f',
          700: '#b01818',
          800: '#911818',
          900: '#781a1a',
          950: '#410909',
        },
        sun: {
          50: '#fffbea',
          100: '#fff3c4',
          200: '#ffe788',
          300: '#ffd84a',
          400: '#f8c81c',
          500: '#f0b800',
          600: '#d18f00',
          700: '#a66503',
          800: '#894e0a',
          900: '#74400f',
          950: '#442104',
        },
        cream: '#f6f7fb',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-skyline':
          'linear-gradient(160deg, rgba(14,16,53,0.96) 0%, rgba(26,26,98,0.9) 50%, rgba(35,46,120,0.82) 100%)',
      },
    },
  },
  plugins: [],
};
