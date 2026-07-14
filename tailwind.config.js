/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Manrope', 'system-ui', 'sans-serif'],
                display: ['Space Grotesk', 'Manrope', 'sans-serif'],
            },
            colors: {
                ink: {
                    950: '#050816',
                    900: '#09111f',
                    800: '#111b2f',
                    700: '#1a2842',
                },
                aura: {
                    400: '#78e6ff',
                    500: '#4fd1ff',
                    600: '#2aa7ff',
                    700: '#1b6ee8',
                    800: '#163e85',
                },
            },
            boxShadow: {
                glow: '0 0 0 1px rgba(127,219,255,0.14), 0 20px 80px rgba(10, 16, 34, 0.55)',
            },
            backgroundImage: {
                'hero-radial': 'radial-gradient(circle at top, rgba(79, 209, 255, 0.24), transparent 38%), radial-gradient(circle at 20% 20%, rgba(120, 230, 255, 0.12), transparent 24%), linear-gradient(180deg, #060816 0%, #050816 100%)',
            },
            keyframes: {
                floatSlow: {
                    '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
                    '50%': { transform: 'translate3d(0, -16px, 0) scale(1.03)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '0% 50%' },
                    '100%': { backgroundPosition: '100% 50%' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: '0.35', transform: 'scale(0.98)' },
                    '50%': { opacity: '0.85', transform: 'scale(1.04)' },
                },
            },
            animation: {
                floatSlow: 'floatSlow 12s ease-in-out infinite',
                shimmer: 'shimmer 14s ease infinite',
                pulseGlow: 'pulseGlow 10s ease-in-out infinite',
            },
        },
    },
    plugins: [],
};