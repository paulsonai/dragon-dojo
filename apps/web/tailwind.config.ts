import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        dojo: {
          red: '#C0392B',
          gold: '#F39C12',
          black: '#0A0A0A',
          dragon: '#8B0000',
        },
      },
      fontFamily: {
        dojo: ['var(--font-geist-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
