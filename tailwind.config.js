/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand-bg': '#F5F0EB',
                'brand-charcoal': '#1A1A1A',
                'brand-accent': '#D97706',
                'brand-muted': '#6B7280',
                'brand-border': '#E5DDD5',
                'brand-light': '#EDE8E2',
                'brand-card': '#FFFFFF',
            },
            fontFamily: {
                sans: ['Outfit', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['Syne', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'card': '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)',
                'card-hover': '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)',
            },
        },
    },
    plugins: [],
}
