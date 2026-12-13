/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        clinical: '#F6F9FC',
        brand: {
          DEFAULT: '#0066CC',
          50: '#E8F5FF',
          100: '#D1E8FF',
          200: '#B3D8FF',
          500: '#0066CC',
          600: '#0066CC',
          700: '#0052A3',
          800: '#003E7D',
        },
        teal: {
          DEFAULT: '#00A896',
          soft: '#E5F7F2',
        },
        ink: {
          DEFAULT: '#172B45',
          muted: '#667A91',
        },
        line: '#DEE8F2',
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F6F9FC',
          table: '#F2F7FC',
        },
        status: {
          successBg: '#E8F7ED',
          successText: '#1A995C',
          warningBg: '#FFF5D9',
          warningText: '#BF780A',
          dangerBg: '#FFEBEB',
          dangerText: '#C73838',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
