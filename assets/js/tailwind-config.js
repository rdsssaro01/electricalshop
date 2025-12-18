tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#EF1C24", // Vibrant Red from the image
                "background-light": "#FFFFFF",
                "background-dark": "#111827",
                "surface-light": "#F9FAFB",
                "surface-dark": "#1F2937",
                "border-light": "#E5E7EB",
                "border-dark": "#374151"
            },
            fontFamily: {
                sans: ["Montserrat", "sans-serif"],
            },
            borderRadius: {
                DEFAULT: "0.25rem",
                'lg': '0.5rem',
                'xl': '0.75rem',
                '2xl': '1rem',
            },
        },
    },
};
