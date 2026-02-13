# Deployment Guide - Ahmed Twfeek Portfolio

## 🌐 Deployment Options

### Option 1: Netlify (Recommended - Free & Easy)

1. **Create a GitHub Repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub account
   - Select your portfolio repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Custom Domain** (Optional):
   - In Netlify dashboard, go to "Domain settings"
   - Add your custom domain
   - Follow DNS configuration instructions

---

### Option 2: Vercel (Also Free & Great)

1. **Push to GitHub** (same as above)

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite settings
   - Click "Deploy"

3. **Custom Domain**:
   - Go to project settings → "Domains"
   - Add your custom domain

---

### Option 3: GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   Add these scripts:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://YOUR_USERNAME.github.io/YOUR_REPO_NAME"
   }
   ```

3. **Update vite.config.js**:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/YOUR_REPO_NAME/'
   })
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

---

## 📝 Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] Replace placeholder CV with actual PDF (`public/Ahmed_Twfeek_CV.pdf`)
- [ ] Update project links in `src/components/Projects.jsx`
- [ ] Add real project images (replace placeholder URLs)
- [ ] Test all links (GitHub, LinkedIn, Email, Phone)
- [ ] Test contact form
- [ ] Check mobile responsiveness
- [ ] Run production build locally: `npm run build && npm run preview`
- [ ] Check for console errors
- [ ] Verify all animations work smoothly

---

## 🎨 Customization Before Deploy

### 1. Add Your Real Projects

Edit `src/components/Projects.jsx`:

```javascript
const projects = [
  {
    title: 'Your Project Name',
    description: 'Short description',
    longDescription: 'Detailed description',
    tech: ['ASP.NET Core', 'SQL Server'],
    tags: ['ASP.NET', 'SQL Server'],
    github: 'https://github.com/a7medtwfeek/your-repo',
    demo: 'https://your-demo-url.com',
    image: 'URL_TO_PROJECT_IMAGE',
  },
  // Add more projects...
];
```

### 2. Add Real Project Images

You can:
- Use screenshots of your projects
- Generate images using AI
- Use free stock photos from [Unsplash](https://unsplash.com)

### 3. Update CV

Replace `public/Ahmed_Twfeek_CV.pdf` with your actual CV PDF file.

---

## 🔧 Environment Variables (If Needed)

If you add backend integration later, create `.env` file:

```env
VITE_API_URL=your_api_url
VITE_CONTACT_EMAIL=your_email
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 📊 Analytics (Optional)

### Add Google Analytics

1. Get tracking ID from [analytics.google.com](https://analytics.google.com)

2. Add to `index.html` before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🚀 Performance Tips

1. **Optimize Images**:
   - Use WebP format
   - Compress images using [TinyPNG](https://tinypng.com)
   - Use appropriate sizes

2. **Lazy Loading**:
   Already implemented with Framer Motion's `useInView`

3. **Code Splitting**:
   Vite handles this automatically

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Routing Issues on Netlify
Create `public/_redirects` file:
```
/*    /index.html   200
```

### Routing Issues on Vercel
Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

---

## 📞 Support

If you need help:
- Check Vite docs: [vitejs.dev](https://vitejs.dev)
- Check Tailwind docs: [tailwindcss.com](https://tailwindcss.com)
- Check Framer Motion docs: [framer.com/motion](https://www.framer.com/motion)

---

**Good luck with your deployment! 🚀**
