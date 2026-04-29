/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        basicswhite: "var(--basicswhite)",
        "color-tokens-in-text-link": "var(--color-tokens-in-text-link)",
        "digital-ctas-linksvenmo-digital-blue":
          "var(--digital-ctas-linksvenmo-digital-blue)",
        "variable-collection-dark-mode-black-tint":
          "var(--variable-collection-dark-mode-black-tint)",
        "variable-collection-dark-mode-blue-tint-4":
          "var(--variable-collection-dark-mode-blue-tint-4)",
        "variable-collection-DARK-MODE-CACTUS":
          "var(--variable-collection-DARK-MODE-CACTUS)",
        "variable-collection-dark-mode-denim":
          "var(--variable-collection-dark-mode-denim)",
        "variable-collection-dark-mode-venmo-blue":
          "var(--variable-collection-dark-mode-venmo-blue)",
        "venmo-brand-colors-black": "var(--venmo-brand-colors-black)",
        "venmo-brand-colors-black-duplicate":
          "var(--venmo-brand-colors-black-duplicate)",
        "venmo-brand-colors-ramen": "var(--venmo-brand-colors-ramen)",
        "venmo-brand-colors-venmo-blue-tint-4":
          "var(--venmo-brand-colors-venmo-blue-tint-4)",
        "venmo-brand-colors-white": "var(--venmo-brand-colors-white)",
      },
      fontFamily: {
        "body-body": "var(--body-body-font-family)",
        "body-r": "var(--body-r-font-family)",
        "h2-48pt": "var(--h2-48pt-font-family)",
        "h3-36pt": "var(--h3-36pt-font-family)",
      },
    },
  },
  plugins: [],
};
