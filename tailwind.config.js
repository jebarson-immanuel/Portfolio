/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'cyber-green': '#94A3C2',
                'cyber-black': '#0a0a0a',
                'cyber-gray': '#111111',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['"JetBrains Mono"', '"Share Tech Mono"', 'monospace'],
            },
        },
    },
    plugins: [],
}
