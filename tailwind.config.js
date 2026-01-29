/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#1a2744',
                    light: '#2a3a5c',
                },
                gold: {
                    DEFAULT: '#c9a962',
                    light: '#d4b978',
                },
                cream: {
                    DEFAULT: '#faf9f6',
                    dark: '#f5f3ef',
                },
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
