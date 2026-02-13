/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#e6f1ff',
                    100: '#b3d7ff',
                    200: '#80bdff',
                    300: '#4da3ff',
                    400: '#1a89ff',
                    500: '#0070f3',
                    600: '#005ac0',
                    700: '#00448d',
                    800: '#002e5a',
                    900: '#001827',
                },
                accent: {
                    50: '#e6fffa',
                    100: '#b3fff0',
                    200: '#80ffe6',
                    300: '#4dffdc',
                    400: '#1affd2',
                    500: '#00e6c8',
                    600: '#00b39f',
                    700: '#008076',
                    800: '#004d4d',
                    900: '#001a24',
                },
            },
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
                display: ['Inter', 'sans-serif'],
            },
            animation: {
                'gradient': 'gradient 8s linear infinite',
                'float': 'float 6s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-down': 'slideDown 0.5s ease-out',
                'fade-in': 'fadeIn 0.6s ease-out',
                'scale-in': 'scaleIn 0.5s ease-out',
            },
            keyframes: {
                gradient: {
                    '0%, 100%': {
                        'background-size': '200% 200%',
                        'background-position': 'left center'
                    },
                    '50%': {
                        'background-size': '200% 200%',
                        'background-position': 'right center'
                    },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                glow: {
                    '0%': { 'box-shadow': '0 0 5px rgba(0, 230, 200, 0.5), 0 0 10px rgba(0, 230, 200, 0.3)' },
                    '100%': { 'box-shadow': '0 0 20px rgba(0, 230, 200, 0.8), 0 0 30px rgba(0, 230, 200, 0.5)' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(100px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-100px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(0.8)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
