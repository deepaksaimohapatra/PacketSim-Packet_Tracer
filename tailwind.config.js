/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Custom palette for the network simulator (dark mode focus)
                canvas: '#0f172a', // slate-900
                panel: '#1e293b', // slate-800
                border: '#334155', // slate-700
                primary: '#3b82f6', // blue-500
                success: '#22c55e', // green-500
                error: '#ef4444', // red-500
                warning: '#f59e0b', // amber-500
            }
        },
    },
    plugins: [],
}
