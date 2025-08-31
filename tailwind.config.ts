import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './app/**/*.{ts,tsx}',        // App Router
        './pages/**/*.{ts,tsx}',      // Pages Router
        './components/**/*.{ts,tsx}', // Components
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-montserrat)', 'Helvetica', 'sans-serif'],
            },
        },
    },
    plugins: [],
}

export default config
