/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'volcanic-black': '#050506',
                'obsidian': '#0f0f12',
                'magma-red': '#ff2a00',
                'ember-orange': '#ff8c00',
                'lava-glow': '#ff4500',
                'ash-grey': '#626266',
                'smoke-white': '#f8f8fa',
                'accent-blue': '#00f2ff',
            },
            fontFamily: {
                'main': ['Outfit', 'Inter', 'sans-serif'],
                'cinematic': ['Cinzel Decorative', 'serif'],
            },
        },
    },
    plugins: [],
}
