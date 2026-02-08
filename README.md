# TalhaFlow - Modern SaaS Landing Page

A modern, responsive SaaS landing page built with React, Vite, and Tailwind CSS by **Talha**.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38B2AC?logo=tailwindcss)

## Preview

A sleek team collaboration platform landing page featuring:
- Glassmorphism navigation bar
- Animated floating elements
- Gradient text effects
- Dark/Light mode toggle

## Features

- **Fully Responsive** - Mobile-first design that looks great on all devices
- **Dark/Light Mode** - Toggle between themes with smooth transitions
- **Modern Animations** - Floating elements, slide-in effects, and gradient animations
- **Glassmorphism UI** - Beautiful blurred navbar with transparency effects
- **Reusable Components** - Clean, modular code architecture
- **Props-Based Data** - Dynamic content passed via props

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React JS 19 | Frontend library |
| Vite 7 | Build tool & dev server |
| Tailwind CSS v4 | Utility-first CSS framework |
| React Icons | Icon library |

## Sections

| Section | Description |
|---------|-------------|
| **Navbar** | Fixed glassmorphism navbar with logo, nav links, dark mode toggle, mobile menu |
| **Hero** | Animated background, gradient text, floating cards, stats, CTA buttons |
| **Features** | 4 feature cards with icons, hover effects, passed via props |
| **Pricing** | 3 pricing tiers with "Most Popular" badge, feature lists |
| **Footer** | Newsletter signup, link columns, social media icons |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/talhaflow.git

# Navigate to project
cd talhaflow

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx      # Navigation with dark mode toggle
│   ├── Hero.jsx        # Hero section with animations
│   ├── Feature.jsx     # Reusable feature card component
│   ├── Features.jsx    # Features section with data
│   ├── Pricing.jsx     # Pricing cards section
│   └── Footer.jsx      # Footer with newsletter & socials
├── App.jsx             # Main app with dark mode state
├── main.jsx            # React entry point
└── index.css           # Tailwind imports & custom animations
```

## Deployment

This project is ready to deploy on **Vercel**:

1. Push code to GitHub
2. Import project in Vercel
3. Vercel auto-detects Vite and deploys

## Author

**Talha** - SMIT React Project

## License

MIT License - feel free to use this project for learning or your own projects!

---

Built with React + Vite + Tailwind CSS
