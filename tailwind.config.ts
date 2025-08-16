/* eslint-disable @typescript-eslint/no-require-imports */
import type { Config } from 'tailwindcss';

const config: Config = {
    darkMode: ['class'],
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        container: {
            center: true,
            padding: '1.5rem',
            screens: {
                sm: '1340px',
                // sm: '640px',
                // md: '768px',
                // lg: '1024px',
                // xl: '1280px',
            },
        },
        extend: {
            screens: {
                'custom-lg': '1120px',
            },
            boxShadow: {
                'custom-sm': '0px 1px 2px 0px #1018280D',
            },
            colors: {
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                primary: {
                    '50': '#f0f8ff',
                    '100': '#e0f0fe',
                    '200': '#bae1fd',
                    '300': '#7dcafc',
                    '400': '#38aff8',
                    '500': '#0e95e9',
                    '600': '#0270bd',
                    '700': '#035ea1',
                    '800': '#075085',
                    '900': '#0c436e',
                    '950': '#082a49',
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))',
                },
                'text-default': '#344054',
                secondary: {
                    // '50': '#f2fbfa',
                    // '100': '#d5f2ef',
                    // '200': '#aae5e1',
                    // '300': '#78d0cc',
                    // '400': '#4cb5b4',
                    // '500': '#36a5a6',
                    // '600': '#26787b',
                    // '700': '#226063',
                    // '800': '#1f4d50',
                    // '900': '#1e4143',
                    // '950': '#0c2527',
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))',
                },
                tertiary: {
                    DEFAULT: 'hsl(var(--tertiary))',
                    foreground: 'hsl(var(--tertiary-foreground))',
                },
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))',
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))',
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))',
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))',
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))',
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                chart: {
                    '1': 'hsl(var(--chart-1))',
                    '2': 'hsl(var(--chart-2))',
                    '3': 'hsl(var(--chart-3))',
                    '4': 'hsl(var(--chart-4))',
                    '5': 'hsl(var(--chart-5))',
                },
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
            },
        },
    },

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    plugins: [
        require('tailwindcss-animate'),
        require('@tailwindcss/typography'),
    ],
};
export default config;
