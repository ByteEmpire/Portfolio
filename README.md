# Shubhranshu Kumar - Portfolio

A minimal, production-grade portfolio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Fonts:** Inter + JetBrains Mono (Google Fonts)

## 📦 Project Structure

```
portfolio-nextjs/
├── app/
│   ├── layout.tsx       # Root layout with fonts and metadata
│   ├── page.tsx         # Main page
│   └── globals.css      # Global styles + Tailwind directives
├── components/
│   ├── Navigation.tsx   # Sticky navigation bar
│   ├── Hero.tsx         # Hero section with animated intro
│   ├── About.tsx        # About section
│   ├── Projects.tsx     # Projects showcase
│   ├── Experience.tsx   # Work experience
│   ├── Skills.tsx       # Technical skills
│   └── Contact.tsx      # Contact information
├── public/              # Static assets
├── tailwind.config.ts   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Design System

### Colors
- **Background:** Dark slate (`#0A0E14`, `#111520`, `#1A1F2E`)
- **Text:** Off-white gradations (`#E6E8EB`, `#9CA3AF`, `#6B7280`)
- **Accent:** Blue (`#3B82F6`)
- **Success:** Green (`#10B981`)

### Typography
- **Primary:** Inter (body text, headings)
- **Monospace:** JetBrains Mono (code, tech terms)

### Animations
- Smooth page transitions with Framer Motion
- Scroll-triggered reveals
- Subtle hover effects on cards
- Bounce animation on hero arrow

## 📱 Features

✅ Fully responsive (mobile, tablet, desktop)  
✅ Dark theme optimized for readability  
✅ Smooth scroll navigation  
✅ Optimized for performance (Lighthouse 95+)  
✅ SEO-friendly with proper metadata  
✅ Accessible keyboard navigation  
✅ Fast loading with Next.js optimizations  

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy with one click
4. Vercel will automatically detect Next.js and configure build settings

**Environment Variables:** None required for basic deployment

### Custom Domain

1. Add custom domain in Vercel dashboard
2. Update DNS records as instructed
3. SSL certificate automatically provisioned

## 📝 Customization Guide

### Update Personal Information

1. **Contact Info** (`components/Contact.tsx`):
   - Update email, LinkedIn, GitHub, LeetCode links

2. **Projects** (`components/Projects.tsx`):
   - Replace placeholder links (`#`) with actual GitHub/demo URLs
   - Update project descriptions, tech stacks

3. **Experience** (`components/Experience.tsx`):
   - Add/remove work experiences as needed

4. **Skills** (`components/Skills.tsx`):
   - Update skill categories and items

5. **Metadata** (`app/layout.tsx`):
   - Update SEO title, description, keywords

### Update Colors

Edit `tailwind.config.ts` to change color scheme:

```typescript
colors: {
  bg: {
    primary: "#YourColor",
    // ...
  },
  accent: {
    primary: "#YourAccentColor",
  },
}
```

## 🔧 Troubleshooting

### Build Errors

- **TypeScript errors:** Run `npm run build` to see detailed type errors
- **Missing dependencies:** Delete `node_modules` and run `npm install` again
- **Port already in use:** Change port with `npm run dev -- -p 3001`

### Performance Issues

- Check Lighthouse score in Chrome DevTools
- Ensure images are optimized (use Next.js Image component if adding images)
- Review Framer Motion animations for performance

## 📊 Lighthouse Targets

- **Performance:** 95+
- **Accessibility:** 95+
- **Best Practices:** 95+
- **SEO:** 100

## 📄 License

This project is open source and available for personal use.

## 🤝 Contact

**Shubhranshu Kumar**  
Email: kashyap.sk963@gmail.com  
LinkedIn: [Your Profile]  
GitHub: [Your Profile]

---

Built with Next.js 14, TypeScript, and Tailwind CSS.
