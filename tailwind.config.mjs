/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: '#FDF6EC',
        'cream-dark': '#F5EBD8',
        ink: '#2D2A24',
        'ink-light': '#5C5750',
        'ink-lighter': '#8A857D',
        accent: {
          orange: '#E8734A',
          'orange-light': '#F09A7A',
          teal: '#2B9E9E',
          'teal-light': '#5CBCBC',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#1A1915',
          'dark-elevated': '#252320',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.ink.DEFAULT', '#2D2A24'),
            '--tw-prose-headings': theme('colors.ink.DEFAULT', '#2D2A24'),
            '--tw-prose-links': theme('colors.accent.teal'),
            '--tw-prose-code': theme('colors.accent.orange'),
            maxWidth: '72ch',
          },
        },
        invert: {
          css: {
            '--tw-prose-body': '#E8E4DD',
            '--tw-prose-headings': '#F5F0E8',
            '--tw-prose-links': theme('colors.accent.teal-light'),
            '--tw-prose-code': theme('colors.accent.orange-light'),
          },
        },
      }),
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
