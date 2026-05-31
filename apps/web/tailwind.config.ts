import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#FBEAF0',
          100: '#F4C0D1',
          200: '#ED93B1',
          400: '#D4537E',
          600: '#993556',
          800: '#72243E',
          900: '#4B1528',
        },
        teal: {
          50:  '#E1F5EE',
          400: '#1D9E75',
          600: '#0F6E56',
          800: '#085041',
        },
        purple: {
          50:  '#EEEDFE',
          400: '#7F77DD',
          600: '#534AB7',
          800: '#3C3489',
        },
        gold: {
          100: '#FAC775',
          400: '#EF9F27',
          600: '#854F0B',
        },
        neutral: {
          50:  '#F1EFE8',
          100: '#D3D1C7',
          400: '#888780',
          600: '#5F5E5A',
          900: '#2C2C2A',
        },
      },
      fontFamily: {
        sans:    ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm:   '4px',
        md:   '8px',
        lg:   '12px',
        xl:   '16px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.06)',
        md: '0 4px 12px rgba(0,0,0,0.08)',
        lg: '0 8px 24px rgba(0,0,0,0.10)',
      },
    },
  },
  plugins: [],
};

export default config;
