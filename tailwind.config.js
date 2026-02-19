/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F3EF',
        charcoal: '#1A1A1A',
        'muted-gold': '#C2A25A',
        'soft-gray': '#8E8A81',
        'warm-paper': '#ECE7DE',
        'warm-beige': '#ECE7DE',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        silk: '0 18px 48px -38px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
};
