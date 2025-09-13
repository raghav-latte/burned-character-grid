module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'burned-orange': '#FF6B35',
        'burned-dark': '#1a1a1a',
        'burned-gray': '#2d2d2d',
      },
    },
  },
  plugins: [],
}