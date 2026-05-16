/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}"],
  theme: {
    extend: {
      colors: {
        accent: "#E10600"
      },
      fontFamily: {
        heading: ["Khand", "sans-serif"],
        body: ["Switzer", "sans-serif"]
      }
    }
  },
  plugins: []
};
