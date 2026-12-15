/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'sans-serif'],
      },
      colors: {
        sage: {
          50: '#f4f9f4',
          100: '#e4f1e3',
          200: '#c8e3c7',
          300: '#9fce9e',
          400: '#72b271',
          500: '#529754',
          600: '#3e7a41',
          700: '#336134',
          800: '#2a4e2c',
          900: '#234025',
        },
        teal: {
          50: '#f0faf9',
          100: '#daf2f0',
          200: '#b8e5e2',
          300: '#89d1cd',
          400: '#56b5b1',
          500: '#3a9a97',
          600: '#2e7c7a',
          700: '#286463',
          800: '#245151',
          900: '#1e4344',
          950: '#0e2e30',
        },
        cream: {
          50: '#fdfcf8',
          100: '#faf7ee',
          200: '#f4edda',
          300: '#eaddbe',
        },
        sand: {
          100: '#f6f1e7',
          200: '#ede2cd',
          300: '#ddc9a3',
        },
      },
      boxShadow: {
        soft: '0 4px 24px -6px rgba(30, 67, 68, 0.08)',
        lifted: '0 18px 50px -12px rgba(30, 67, 68, 0.18)',
        glass: '0 8px 32px rgba(30, 67, 68, 0.10)',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(160deg, rgba(250,247,238,0.95) 0%, rgba(240,250,249,0.9) 45%, rgba(218,242,240,0.85) 100%)',
      },
    },
  },
  plugins: [],
};
