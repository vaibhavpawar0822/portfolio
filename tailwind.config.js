export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        soft: '#f6f2ee',
        ink: '#111111',
        stone: '#77747a',
      },
      boxShadow: {
        glow: '0 28px 80px rgba(17, 17, 17, 0.08)',
      },
    },
  },
  plugins: [],
};
