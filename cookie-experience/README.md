# Cookie Experience - Premium 3D Interactive Website

A cinematic, award-winning 3D interactive website featuring a premium cookie as the main character. Built with modern web technologies for an immersive scroll-based experience.

## 🌟 Features

- **Cinematic 3D Scrolling**: Smooth scroll-triggered animations with the cookie traveling through scenes
- **Premium UI/UX**: Apple/Stripe-inspired design with glassmorphism and luxury aesthetics
- **Interactive Elements**: Custom cursor, magnetic buttons, hover effects
- **Optimized Performance**: 
  - Code splitting and lazy loading
  - GPU-optimized rendering
  - Tree shaking and minification
  - Target: 95+ Lighthouse Performance score
- **Responsive Design**: Perfect on desktop, laptop, tablet, and mobile
- **Accessibility**: Keyboard navigation, ARIA labels, semantic HTML
- **SEO Optimized**: Meta tags, Open Graph, Twitter cards, structured data

## 🛠️ Technology Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **Drei** - Useful helpers for R3F
- **PostProcessing** - Bloom, depth of field effects
- **GSAP** - Professional animations with ScrollTrigger
- **Framer Motion** - React animation library

## 📦 Installation

```bash
cd cookie-experience
npm install
```

## 🚀 Development

```bash
npm run dev
```

The development server will start at `http://localhost:5173`

## 🏗️ Build

```bash
npm run build
```

Production build optimized for deployment.

## 📁 Project Structure

```
cookie-experience/
├── public/
│   └── cookie.svg          # Favicon
├── src/
│   ├── assets/             # Static assets
│   ├── components/
│   │   ├── Cookie.jsx      # 3D Cookie component
│   │   ├── CustomCursor.jsx # Animated cursor
│   │   ├── Lighting.jsx    # Scene lighting setup
│   │   ├── Particles.jsx   # Floating particles
│   │   ├── Scene3D.jsx     # Main 3D scene
│   │   └── SceneCamera.jsx # Camera controller
│   ├── hooks/              # Custom React hooks
│   ├── styles/
│   │   └── index.css       # Global styles
│   ├── App.jsx             # Main application
│   └── main.jsx            # Entry point
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🎨 Design Philosophy

### Color Palette
- **Primary**: Warm cookie tones (#d4a76a, #c9995a)
- **Background**: Deep navy gradient (#1a1a2e → #0f0f23)
- **Accents**: Cream (#f5e6d3), Dark chocolate (#3d2817)

### Typography
- **Headings**: Playfair Display (serif, elegant)
- **Body**: Inter (sans-serif, clean)

### Animation Principles
- Smooth easing (power3.out)
- Staggered reveals
- Parallax effects
- Physics-inspired motion

## 🎯 Sections

1. **Hero**: Cookie appears center-top with floating animation
2. **Premium Ingredients**: Cookie moves left, stats animate in
3. **Artisan Craftsmanship**: Cookie moves right, features list
4. **Collections Cards**: Cookie shrinks into center card
5. **CTA**: Cookie enlarges with call-to-action button

## 🌐 Deployment

### Vercel
```bash
npm install -g vercel
vercel deploy
```

### Netlify
```bash
npm run build
netlify deploy --dir=dist
```

### GitHub Pages
```bash
npm run build
# Deploy dist folder to gh-pages branch
```

## ⚡ Performance Optimizations

- **Code Splitting**: Manual chunks for three.js and animations
- **Lazy Loading**: Suspense for 3D components
- **Asset Optimization**: Minimal geometry, no external textures
- **Render Optimization**: DPR clamping, performance monitoring
- **Tree Shaking**: ES modules, unused code elimination

## ♿ Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Focus states for interactive elements
- ARIA labels where appropriate
- Sufficient color contrast

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Laptop: 992px - 1199px
- Tablet: 768px - 991px
- Mobile: < 768px

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

WebGL 2.0 required for 3D rendering.

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🙏 Credits

Built with passion using modern web technologies. Inspired by Awwwards-winning websites and premium brand experiences.

---

**Enjoy the ultimate cookie experience! 🍪**
