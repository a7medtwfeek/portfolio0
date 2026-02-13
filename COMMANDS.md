# ⚡ Commands Cheat Sheet

## 🚀 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install dependencies
npm install

# Install a new package
npm install package-name

# Install a dev dependency
npm install -D package-name
```

---

## 📁 Project Structure

```
protofolio/
├── public/                 # Static files
│   └── Ahmed_Twfeek_CV.pdf # Your CV (replace this!)
├── src/
│   ├── components/         # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Certifications.jsx
│   │   ├── DEPI.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── tailwind.config.js     # Tailwind configuration
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies
```

---

## 🎨 Quick Customization Guide

### Change Colors
**File**: `tailwind.config.js`
```javascript
colors: {
  primary: { 500: '#0070f3' },  // Change this
  accent: { 500: '#00e6c8' },   // And this
}
```

### Update Personal Info
**Files to edit**:
- `src/components/Hero.jsx` - Name, title, social links
- `src/components/About.jsx` - About text, timeline
- `src/components/Contact.jsx` - Email, phone
- `src/components/Footer.jsx` - Footer info

### Add/Edit Projects
**File**: `src/components/Projects.jsx`
```javascript
const projects = [
  {
    title: 'Project Name',
    description: 'Short description',
    tech: ['Tech1', 'Tech2'],
    github: 'https://github.com/...',
    demo: 'https://...',
    image: 'https://...',
  },
];
```

### Add/Edit Skills
**File**: `src/components/Skills.jsx`
```javascript
skills: [
  { name: 'Skill Name', level: 85, details: 'Description' }
]
```

### Add/Edit Certifications
**File**: `src/components/Certifications.jsx`
```javascript
{
  title: 'Certification Name',
  issuer: 'Issuer',
  date: 'Month Year',
  skills: ['Skill1', 'Skill2'],
}
```

---

## 🌐 Deployment Commands

### Netlify
```bash
# Build
npm run build

# The dist/ folder will be deployed
```

### Vercel
```bash
# Vercel CLI (optional)
npm i -g vercel
vercel
```

### GitHub Pages
```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

---

## 🔧 Troubleshooting Commands

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf node_modules/.vite

# Check for outdated packages
npm outdated

# Update all packages
npm update

# Fix npm issues
npm cache clean --force
```

---

## 📦 Useful Packages (Already Installed)

- **react** - UI library
- **vite** - Build tool
- **tailwindcss** - CSS framework
- **framer-motion** - Animation library
- **react-icons** - Icon library
- **lucide-react** - More icons

---

## 🎯 Git Commands (For Deployment)

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote
git remote add origin YOUR_REPO_URL

# Push
git push -u origin main

# Check status
git status

# View changes
git diff
```

---

## 🔍 Keyboard Shortcuts (VS Code)

- `Ctrl + P` - Quick file open
- `Ctrl + Shift + F` - Search in all files
- `Ctrl + /` - Toggle comment
- `Alt + Shift + F` - Format document
- `Ctrl + B` - Toggle sidebar
- `Ctrl + J` - Toggle terminal
- `Ctrl + Shift + P` - Command palette

---

## 📱 Browser DevTools Shortcuts

- `F12` - Open DevTools
- `Ctrl + Shift + M` - Toggle device toolbar (mobile view)
- `Ctrl + Shift + C` - Inspect element
- `Ctrl + Shift + J` - Open console

---

## 🎨 Tailwind CSS Quick Reference

### Common Classes
```css
/* Spacing */
p-4, m-4, px-4, py-4, mx-auto

/* Colors */
bg-gray-900, text-white, text-accent-400

/* Flexbox */
flex, items-center, justify-center, gap-4

/* Grid */
grid, grid-cols-3, gap-4

/* Responsive */
md:text-lg, lg:grid-cols-4

/* Hover */
hover:scale-105, hover:text-white

/* Transitions */
transition-all, duration-300
```

---

## 🚀 Performance Tips

```bash
# Analyze bundle size
npm run build
# Check dist/ folder size

# Optimize images before adding
# Use: tinypng.com or squoosh.app

# Test performance
# Use: PageSpeed Insights or Lighthouse
```

---

## 📞 Quick Links

- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion
- **React Icons**: https://react-icons.github.io/react-icons

---

**Save this file for quick reference! 📌**
