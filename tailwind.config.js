/** @type {import('tailwindcss').Config} */
module.exports = {
   darkMode: ['class', 'class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
  	extend: {
  		colors: {
  			border: 'var(--border)',
  			input: 'hsl(var(--input))',
  			ring: 'var(--ring)',
  			background: 'var(--background)',
			background2:'var(--background2)',
		    background3:'var(--background3)',
			background4:"var(--background4)",
  			foreground: 'hsl(var(--foreground))',
			textBase:'var(--text-base)',
			textMain:"var(--text-main)",
			hoverRow:"var(--hover-row)",
			backgroundLayer:"var(--background-layer)",
  			primary: {
  				DEFAULT: 'var(--primary)',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'var(--secondary)',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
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
  			fontFamily: {
  				tajawal: [
  					'Tajawal',
  					'sans-serif'
  				],
  				poppins: [
  					'Poppins',
  					'sans-serif'
  				]
  			},
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: { 
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
		screens: {
		'xxl': '1560px',  // اللاب الكبير
		'xxxl': '1700px',        // شاشات أكبر
		'xxxxl': '1900px',       // الشاشات الكبيرة جدًا
		},
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
