# Banking Presentations - Professional Financial Analysis Portal

A sophisticated React application showcasing DBS and OCBC Q3 2024 financial analyses, built with professional design patterns for senior executives and investment professionals.

## Features

- ✨ **Premium Design**: Corporate branding with DBS and OCBC color schemes
- 🎨 **Smooth Animations**: Framer Motion for elegant transitions
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile
- ⚡ **Lightning Fast**: Built with Vite for optimal performance
- 🎯 **Accessible**: WCAG-compliant with keyboard navigation support
- 🚀 **Vercel-Ready**: One-command deployment configuration

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **CSS Variables** - Design system tokens
- **Google Fonts** - Playfair Display & Inter typography

## Design System

### Brand Colors
- **DBS Red**: `#EB0A1E`
- **OCBC Red**: `#ED1C24`
- **Banking Navy**: `#0A2540`
- **Banking Gold**: `#D4AF37`

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Inter (content)

## Local Development

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Deployment to Vercel

### Option 1: Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Option 2: Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"

### Environment Variables
No environment variables required for this project.

## Project Structure

```
banking-presentations/
├── src/
│   ├── components/
│   │   ├── PresentationCard.jsx    # Reusable card component
│   │   └── PresentationCard.css    # Card styling
│   ├── App.jsx                      # Main application
│   ├── App.css                      # App-level styles
│   ├── globals.css                  # Design system tokens
│   └── main.jsx                     # Entry point
├── public/                          # Static assets
├── vercel.json                      # Vercel configuration
├── package.json                     # Dependencies
└── vite.config.js                   # Vite configuration
```

## Presentations

1. **DBS 3Q2024 Financial Analysis**
   - Comprehensive quarterly performance review
   - Strategic insights for investors

2. **OCBC 3Q2024 Financial Analysis**
   - Detailed financial metrics and trends
   - Executive-level strategic overview

3. **Competitive Analysis & Investment Thesis**
   - Cross-bank comparison
   - Investment recommendations and market positioning

## Customization

### Updating Presentation Links
Edit the `presentations` array in `src/App.jsx`:

```jsx
const presentations = [
  {
    id: 1,
    title: 'Your Title',
    gradient: 'var(--gradient-dbs)',
    url: 'https://your-google-slides-url',
    icon: '🏦',
    delay: 0.1
  },
  // ... more presentations
];
```

### Modifying Colors
Update CSS variables in `src/globals.css`:

```css
:root {
  --dbs-red: #EB0A1E;
  --ocbc-red: #ED1C24;
  /* ... more variables */
}
```

## Performance Optimizations

- ✅ Code splitting with dynamic imports
- ✅ Optimized assets with Vite
- ✅ CSS animations over JavaScript
- ✅ Lazy loading for better initial load
- ✅ Production build minification

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - Feel free to use for your projects

## Credits

Built with Claude AI following modern design system best practices.

---

**For Support**: Contact your development team or refer to [Vite Documentation](https://vitejs.dev/) and [Vercel Documentation](https://vercel.com/docs).
