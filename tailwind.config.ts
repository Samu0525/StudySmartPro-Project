import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					hover: 'hsl(var(--primary-hover))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				success: {
					DEFAULT: 'hsl(var(--success))',
					foreground: 'hsl(var(--success-foreground))'
				},
				warning: {
					DEFAULT: 'hsl(var(--warning))',
					foreground: 'hsl(var(--warning-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Warm Earth Tone Theme Colors
				tan: {
					50: 'hsl(30 54% 95%)',   /* Very light tan */
					100: 'hsl(30 54% 90%)',  /* Light tan */
					200: 'hsl(30 54% 80%)',  /* Lighter tan */
					300: 'hsl(30 54% 70%)',  /* Medium light tan */
					400: 'hsl(30 54% 64%)',  /* Primary tan #D4A373 */
					500: 'hsl(30 54% 58%)',  /* Medium tan */
					600: 'hsl(30 54% 52%)',  /* Darker tan */
					700: 'hsl(30 54% 46%)',  /* Dark tan */
					800: 'hsl(30 54% 40%)',  /* Very dark tan */
					900: 'hsl(30 54% 34%)',  /* Darkest tan */
					950: 'hsl(30 54% 28%)'   /* Ultra dark tan */
				},
				sage: {
					50: 'hsl(79 27% 95%)',   /* Very light sage */
					100: 'hsl(79 27% 90%)',  /* Light sage */
					200: 'hsl(79 27% 85%)',  /* Lighter sage */
					300: 'hsl(79 27% 80%)',  /* Medium light sage */
					400: 'hsl(79 27% 75%)',  /* Primary sage #CCD5AE */
					500: 'hsl(79 27% 70%)',  /* Medium sage */
					600: 'hsl(79 27% 65%)',  /* Darker sage */
					700: 'hsl(79 27% 60%)',  /* Dark sage */
					800: 'hsl(79 27% 55%)',  /* Very dark sage */
					900: 'hsl(79 27% 50%)',  /* Darkest sage */
					950: 'hsl(79 27% 45%)'   /* Ultra dark sage */
				},
				cream: {
					50: 'hsl(54 100% 98%)',  /* Ultra light cream */
					100: 'hsl(54 100% 94%)', /* Primary cream #FEFAE0 */
					200: 'hsl(54 100% 90%)', /* Light cream */
					300: 'hsl(54 100% 85%)', /* Medium light cream */
					400: 'hsl(54 100% 80%)', /* Medium cream */
					500: 'hsl(54 100% 75%)', /* Darker cream */
					600: 'hsl(54 100% 70%)', /* Dark cream */
					700: 'hsl(54 100% 65%)', /* Very dark cream */
					800: 'hsl(54 100% 60%)', /* Darkest cream */
					900: 'hsl(54 100% 55%)', /* Ultra dark cream */
					950: 'hsl(54 100% 50%)'  /* Deepest cream */
				},
				peach: {
					50: 'hsl(43 74% 95%)',   /* Very light peach */
					100: 'hsl(43 74% 89%)',  /* Primary peach #FAEDCD */
					200: 'hsl(43 74% 85%)',  /* Light peach */
					300: 'hsl(43 74% 80%)',  /* Medium light peach */
					400: 'hsl(43 74% 75%)',  /* Medium peach */
					500: 'hsl(43 74% 70%)',  /* Darker peach */
					600: 'hsl(43 74% 65%)',  /* Dark peach */
					700: 'hsl(43 74% 60%)',  /* Very dark peach */
					800: 'hsl(43 74% 55%)',  /* Darkest peach */
					900: 'hsl(43 74% 50%)',  /* Ultra dark peach */
					950: 'hsl(43 74% 45%)'   /* Deepest peach */
				},
				surface: {
					50: 'hsl(79 39% 95%)',   /* Very light surface */
					100: 'hsl(79 39% 90%)',  /* Light surface */
					200: 'hsl(79 39% 85%)',  /* Primary surface #E9EDC9 */
					300: 'hsl(79 39% 80%)',  /* Medium light surface */
					400: 'hsl(79 39% 75%)',  /* Medium surface */
					500: 'hsl(79 39% 70%)',  /* Darker surface */
					600: 'hsl(79 39% 65%)',  /* Dark surface */
					700: 'hsl(79 39% 60%)',  /* Very dark surface */
					800: 'hsl(79 39% 55%)',  /* Darkest surface */
					900: 'hsl(79 39% 50%)',  /* Ultra dark surface */
					950: 'hsl(79 39% 45%)'   /* Deepest surface */
				},
				selection: {
					DEFAULT: 'hsl(var(--selection))',
					foreground: 'hsl(var(--selection-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				editor: {
					background: 'hsl(var(--editor-background))',
					border: 'hsl(var(--editor-border))',
					code: 'hsl(var(--code-background))'
				},
				chat: {
					background: 'hsl(var(--chat-background))',
					user: 'hsl(var(--chat-user))',
					ai: 'hsl(var(--chat-ai))'
				}
			},
			backgroundImage: {
				'gradient-primary': 'var(--gradient-primary)',
				'gradient-success': 'var(--gradient-success)',
				'gradient-card': 'var(--gradient-card)'
			},
			boxShadow: {
				'soft': 'var(--shadow-soft)',
				'medium': 'var(--shadow-medium)',
				'strong': 'var(--shadow-strong)'
			},
			transitionTimingFunction: {
				'smooth': 'var(--transition-smooth)',
				'bounce': 'var(--transition-bounce)'
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
