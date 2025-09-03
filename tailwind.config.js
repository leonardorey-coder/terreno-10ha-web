/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,ts,jsx,tsx,md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#16a34a",    // verde elegante
        ink: "#0b1220"
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        glass: "0 10px 30px rgba(0,0,0,.15)"
      },
      borderColor: {
        glass: "rgba(255,255,255,.25)"
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(255,255,255,.12) 1px, transparent 0)"
      },
      animation: {
        'reveal-up': 'reveal-up .7s ease-out both',
        'fade-in': 'fade-in .6s ease-out both',
        'blur-fade-1': 'blur-fade 1.2s ease-out 0.3s both',
        'blur-fade-2': 'blur-fade 1.2s ease-out 0.6s both',
        'blur-fade-3': 'blur-fade 1.2s ease-out 0.9s both',
      },
      keyframes: {
        'reveal-up': {
          '0%': { opacity: 0, transform: 'translateY(24px) scale(.98)' },
          '100%': { opacity: 1, transform: 'translateY(0) scale(1)' }
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        'blur-fade': {
          '0%': { opacity: 0, filter: 'blur(10px)', transform: 'translateY(20px)' },
          '100%': { opacity: 1, filter: 'blur(0px)', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
}
