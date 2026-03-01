/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                background: 'var(--background)',
                foreground: 'var(--foreground)',
                card: 'var(--card)',
                'card-foreground': 'var(--card-foreground)',
                primary: 'var(--app-primary-hex, #06b6d4)',
                'primary-foreground': '#ffffff',
                secondary: 'var(--secondary)',
                'secondary-foreground': 'var(--secondary-foreground)',
                destructive: '#ef4444',
                'destructive-foreground': '#ffffff',
                warning: '#eab308',
                'warning-foreground': '#ffffff',
                accent: 'var(--app-accent-hex, #0891b2)',
                'accent-foreground': '#ffffff',
                muted: 'var(--muted)',
                'muted-foreground': 'var(--muted-foreground)',
                border: 'var(--border)',
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
            },
            borderRadius: {
                'xl': '0.875rem',
                '2xl': '1rem',
                '3xl': '1.25rem',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'fade-in': 'fadeIn 0.6s ease-out forwards',
                'slide-up': 'slideUp 0.6s ease-out forwards',
                'glow': 'glowPulse 3s ease-in-out infinite',
                'float': 'float 4s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(8px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(24px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                glowPulse: {
                    '0%, 100%': { opacity: '0.15' },
                    '50%': { opacity: '0.25' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            boxShadow: {
                'glow-sm': '0 0 10px rgba(var(--app-primary), 0.15)',
                'glow-md': '0 0 20px rgba(var(--app-primary), 0.2)',
                'glow-lg': '0 0 40px rgba(var(--app-primary), 0.25)',
            }
        },
    },
    plugins: [],
}
