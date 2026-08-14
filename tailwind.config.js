/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#F1F5F9',
        primary: '#1E293B',
        secondary: '#64748B',
        accent: '#3B82F6',
        'light-accent': '#EFF6FF',
        card: '#FFFFFF',
        border: '#E2E8F0',
        success: '#10B98B',
        error: '#DC2626',
        'code-bg': '#0F172A',
        'code-text': '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
