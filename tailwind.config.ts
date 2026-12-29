import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0D1117',
        charcoal: '#161B26',
        navy: '#122640',
        wine: '#4F0E1F',
        wineDark: '#330813',
        crimson: '#8B1538',
        gold: '#C9A24B',
        goldHover: '#B58D35',
        goldLight: '#E8CC82',
        tealAccent: '#0F6B66',
        stoneBg: '#F2F0EC',
        ivoryBg: '#FAF9F6',
        borderLight: '#D8D4CC',
        ink: '#12151C',
        muted: '#525866',
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta)', 'Plus Jakarta Sans', 'Arial', 'sans-serif'],
        display: ['var(--font-sora)', 'Sora', 'Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
