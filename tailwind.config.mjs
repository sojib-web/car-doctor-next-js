import daisyui from "daisyui";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  // ...add your daisyui config here if needed
  daisyui: { ["light"]: true, dark: false, system: true },
};
