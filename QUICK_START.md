# 🚀 QUICK START GUIDE

## 📋 What You Have

Your portfolio is built with:
- **Next.js 14** (React framework)
- **TypeScript** (Type-safe JavaScript)
- **Tailwind CSS** (Utility-first styling)
- **Framer Motion** (Smooth animations)

---

## ⚡ Getting Started (5 Minutes)

### Step 1: Install Node.js

If you don't have Node.js:
1. Go to https://nodejs.org
2. Download LTS version (18+)
3. Install it

**Check installation:**
```bash
node --version
npm --version
```

---

### Step 2: Install Dependencies

```bash
cd portfolio-nextjs
npm install
```

**This will take 1-2 minutes.** It installs all required packages.

---

### Step 3: Run Development Server

```bash
npm run dev
```

**Open browser:** http://localhost:3000

You should see your portfolio! 🎉

---

### Step 4: Make Your First Edit

**Open:** `components/Hero.tsx`

Change:
```typescript
Software engineer.
Building systems that work.
```

To:
```typescript
Your Custom Headline Here.
Your Subheadline.
```

**Save the file.** The browser will auto-refresh!

---

## 🔥 Critical Updates (Before Deploying)

### 1. Update Contact Links

**File:** `components/Contact.tsx`

Replace:
```typescript
href="https://linkedin.com/in/your-profile"
```

With your actual links.

---

### 2. Update Project Links

**File:** `components/Projects.tsx`

Replace ALL `#` with real URLs:
```typescript
links: {
  github: "https://github.com/yourusername/quickcare",
  demo: "https://quickcare-demo.vercel.app",
}
```

---

### 3. Test Everything

```bash
npm run build
```

**If build succeeds:** You're ready to deploy!

**If errors:** Read the error message carefully. Usually it's:
- Missing `;` or `}`
- Wrong TypeScript type
- Typo in import path

---

## 🌐 Deploy to Vercel (Free)

### Step 1: Create GitHub Repository

```bash
git init
git add .
git commit -m "Initial portfolio"
```

Create new repo on GitHub.com, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

### Step 2: Deploy

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Select your portfolio repo
5. Click "Deploy"

**Done!** Your site will be live in 2-3 minutes.

**URL:** `your-repo-name.vercel.app`

---

## 📱 Test Your Live Site

### Checklist:

- [ ] Open on your phone
- [ ] Click all navigation links
- [ ] Test all project links
- [ ] Try the email link
- [ ] Check LinkedIn/GitHub/LeetCode links
- [ ] Scroll through all sections
- [ ] Test on different browsers (Chrome, Safari, Firefox)

---

## 🎨 Customization (Optional)

### Change Colors

**File:** `tailwind.config.ts`

```typescript
accent: {
  primary: "#YOUR_COLOR",  // Change blue accent
}
```

### Change Fonts

**File:** `app/layout.tsx`

Replace `Inter` with another Google Font.

### Add Projects

**File:** `components/Projects.tsx`

Copy-paste a project object and edit it.

---

## 🛠️ Commands Cheat Sheet

```bash
# Development
npm run dev         # Start dev server (http://localhost:3000)

# Production
npm run build       # Build for production (check for errors)
npm start           # Run production build locally

# Cleanup
rm -rf node_modules # Delete installed packages
npm install         # Reinstall packages

# Git
git status          # Check changed files
git add .           # Stage all changes
git commit -m "msg" # Commit with message
git push            # Push to GitHub
```

---

## ❓ FAQ

### Q: How do I change the domain?

A: In Vercel dashboard → Settings → Domains → Add your custom domain

---

### Q: How do I update the site after deploying?

A:
```bash
# Make your changes
git add .
git commit -m "Update portfolio"
git push
```

Vercel auto-deploys when you push to GitHub.

---

### Q: Can I add a blog?

A: Yes, but requires more setup. For now, focus on the core portfolio.

---

### Q: How do I add Google Analytics?

A: See `CUSTOMIZATION_GUIDE.md` → Section 11

---

### Q: Site is slow, what do I do?

A:
1. Run `npm run build` to check bundle size
2. Remove unused animations
3. Optimize any images you added
4. Check Lighthouse score in Chrome DevTools

---

### Q: Build fails with TypeScript error?

A: Read the error message carefully. Usually:
- Missing required property in a project object
- Typo in a variable name
- Wrong import path

**Fix it, then run** `npm run build` **again.**

---

### Q: How do I get help?

A:
1. Read error messages carefully (Google them)
2. Check `CUSTOMIZATION_GUIDE.md`
3. Review Next.js docs: https://nextjs.org/docs
4. Ask on Stack Overflow (search first!)

---

## 🎯 Next Steps

1. ✅ Run `npm run dev` and see your site
2. ✅ Update your contact links
3. ✅ Add real project URLs
4. ✅ Test on mobile
5. ✅ Deploy to Vercel
6. ✅ Share on LinkedIn!

---

## 📚 Learning Resources

**Next.js:**
- https://nextjs.org/docs

**TypeScript:**
- https://www.typescriptlang.org/docs

**Tailwind CSS:**
- https://tailwindcss.com/docs

**Framer Motion:**
- https://www.framer.com/motion

---

## ✅ You're All Set!

Your portfolio is production-ready. Just:
1. Update the links
2. Deploy
3. Share it

**Questions?** Read the other guides:
- `DEPLOYMENT_CHECKLIST.md`
- `CUSTOMIZATION_GUIDE.md`
- `README.md`

---

**Good luck! 🚀**
