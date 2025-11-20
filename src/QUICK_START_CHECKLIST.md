# ✅ CarZone GitHub Setup - Quick Start Checklist

Follow this step-by-step checklist to get your CarZone project on GitHub and running locally.

---

## 📋 Pre-Setup Checklist

Before you begin, make sure you have:

- [ ] **Node.js 18+** installed ([Download](https://nodejs.org))
- [ ] **Git** installed ([Download](https://git-scm.com))
- [ ] **GitHub account** ([Sign up](https://github.com))
- [ ] **Supabase account** ([Sign up](https://supabase.com))
- [ ] **Code editor** (VS Code recommended)

---

## 🎯 Part 1: GitHub Repository Setup (5 minutes)

### Step 1: Create GitHub Repository

- [ ] Go to [github.com](https://github.com)
- [ ] Click **"+"** → **"New repository"**
- [ ] Repository name: `carzone-ecommerce`
- [ ] Description: `Full-stack eCommerce platform for cars and garage services`
- [ ] Visibility: **Public** (or Private)
- [ ] ✅ Check "Add a README file"
- [ ] ✅ Add .gitignore: **Node**
- [ ] Click **"Create repository"**
- [ ] ✅ Copy your repository URL

**Your repo URL should look like:**
```
https://github.com/YOUR_USERNAME/carzone-ecommerce.git
```

---

## 💻 Part 2: Local Project Setup (10 minutes)

### Step 2: Create Local Project

```bash
# 1. Create and enter project folder
mkdir carzone-ecommerce
cd carzone-ecommerce

# 2. Initialize Vite React TypeScript project
npm create vite@latest . -- --template react-ts

# Answer prompts with: y (yes to continue)
```

- [ ] Folder created
- [ ] Vite initialized
- [ ] No errors

### Step 3: Install Dependencies

```bash
# 3. Install core dependencies
npm install react-router-dom @supabase/supabase-js lucide-react date-fns

# 4. Install UI dependencies
npm install sonner@2.0.3 @radix-ui/react-dialog @radix-ui/react-slot class-variance-authority clsx tailwind-merge

# 5. Install Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

- [ ] All packages installed successfully
- [ ] No errors in terminal
- [ ] `node_modules` folder created

### Step 4: Create Folder Structure

```bash
# Create all necessary folders
mkdir -p src/components/ui
mkdir -p src/components/figma
mkdir -p src/contexts
mkdir -p src/pages
mkdir -p src/styles
mkdir -p src/utils/supabase
mkdir -p supabase/functions/server
```

- [ ] All folders created
- [ ] No errors

---

## 📁 Part 3: Copy Files (20 minutes)

### Step 5: Copy Configuration Files

From your **Figma Make** environment, copy these files:

**Root files:**
- [ ] `index.html` → (update if needed)
- [ ] `.gitignore` → (merge with existing)
- [ ] `vite.config.ts` → (update with path alias)
- [ ] `tailwind.config.js` → (replace completely)
- [ ] `tsconfig.json` → (update with paths)
- [ ] `tsconfig.node.json` → (create if missing)

### Step 6: Copy Source Files

- [ ] `/App.tsx` → `src/App.tsx`
- [ ] Create `src/main.tsx` (see COPY_ALL_FILES.md)
- [ ] `/styles/globals.css` → `src/styles/globals.css`

### Step 7: Copy Contexts

- [ ] `/contexts/AuthContext.tsx` → `src/contexts/AuthContext.tsx`
- [ ] `/contexts/CartContext.tsx` → `src/contexts/CartContext.tsx`

### Step 8: Copy Components

- [ ] `/components/Navbar.tsx` → `src/components/Navbar.tsx`
- [ ] `/components/CarCard.tsx` → `src/components/CarCard.tsx`
- [ ] `/components/ServiceCard.tsx` → `src/components/ServiceCard.tsx`
- [ ] Create `src/components/figma/ImageWithFallback.tsx` (see COPY_ALL_FILES.md)

### Step 9: Copy UI Components

From `/components/ui/`, copy these **essential** files:

**Required (must have):**
- [ ] `utils.ts` → `src/components/ui/utils.ts`
- [ ] `button.tsx` → `src/components/ui/button.tsx`
- [ ] `dialog.tsx` → `src/components/ui/dialog.tsx`

**Optional (copy all for full functionality):**
- [ ] All other UI files from `/components/ui/` folder

### Step 10: Copy Pages

From `/pages/`, copy all 9 files:

- [ ] `Home.tsx` → `src/pages/Home.tsx`
- [ ] `Shop.tsx` → `src/pages/Shop.tsx`
- [ ] `CarDetail.tsx` → `src/pages/CarDetail.tsx`
- [ ] `Services.tsx` → `src/pages/Services.tsx`
- [ ] `Cart.tsx` → `src/pages/Cart.tsx`
- [ ] `Checkout.tsx` → `src/pages/Checkout.tsx`
- [ ] `Dashboard.tsx` → `src/pages/Dashboard.tsx`
- [ ] `Login.tsx` → `src/pages/Login.tsx`
- [ ] `Signup.tsx` → `src/pages/Signup.tsx`

### Step 11: Copy Backend

- [ ] `/supabase/functions/server/index.tsx` → `supabase/functions/server/index.tsx`
- [ ] ⚠️ **DO NOT** copy `kv_store.tsx` (it's auto-generated)

---

## 🔐 Part 4: Supabase Setup (5 minutes)

### Step 12: Get Supabase Credentials

- [ ] Go to [supabase.com/dashboard](https://supabase.com/dashboard)
- [ ] Create new project or open existing
- [ ] Wait for project to finish setting up
- [ ] Go to **Settings** → **API**
- [ ] Copy **Project URL** (e.g., `https://bnmxwmfkbvjiiiaphark.supabase.co`)
- [ ] Extract Project ID: `bnmxwmfkbvjiiiaphark`
- [ ] Copy **anon public** key (long string starting with `eyJ...`)

### Step 13: Create Environment File

Create `.env` in your project root:

```bash
# Create .env file
touch .env
```

Add this content (replace with YOUR values):

```env
VITE_SUPABASE_PROJECT_ID=bnmxwmfkbvjiiiaphark
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
```

- [ ] `.env` file created
- [ ] Project ID added
- [ ] Anon key added
- [ ] Verified `.env` is in `.gitignore`

### Step 14: Update Supabase Info File

Edit `src/utils/supabase/info.tsx`:

```typescript
// Option 1: Use environment variables (RECOMMENDED)
export const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID || '';
export const publicAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
```

- [ ] File updated to use environment variables
- [ ] Saved

---

## ✅ Part 5: Verification (5 minutes)

### Step 15: Test Locally

```bash
# Run development server
npm run dev
```

**Check that:**
- [ ] Server starts without errors
- [ ] Shows: "Local: http://localhost:5173"
- [ ] No TypeScript errors in terminal

### Step 16: Test in Browser

Open [http://localhost:5173](http://localhost:5173)

**Test these features:**
- [ ] ✅ Home page loads
- [ ] ✅ Can navigate to Shop
- [ ] ✅ Cars display with images
- [ ] ✅ Can filter cars by brand
- [ ] ✅ Can click on a car to view details
- [ ] ✅ Can add car to cart
- [ ] ✅ Cart shows item count
- [ ] ✅ Can navigate to Services
- [ ] ✅ Can click "Sign Up"
- [ ] ✅ No console errors (open DevTools: F12)

### Step 17: Create Test Account

- [ ] Click "Sign Up"
- [ ] Fill in test details:
  - Name: Test User
  - Email: test@example.com
  - Password: test123456
- [ ] Submit form
- [ ] ✅ Account created successfully
- [ ] ✅ Redirected to Dashboard
- [ ] ✅ Can see Dashboard stats

### Step 18: Test Full Flow

- [ ] Go to Shop
- [ ] Add a car to cart
- [ ] Go to Cart
- [ ] Update quantity
- [ ] Proceed to Checkout
- [ ] Fill in checkout form
- [ ] Place order
- [ ] ✅ Order created successfully
- [ ] ✅ Redirected to Dashboard
- [ ] ✅ Order appears in Dashboard

### Step 19: Build Test

```bash
# Test production build
npm run build
```

- [ ] ✅ Build completes successfully
- [ ] ✅ No errors
- [ ] ✅ `dist` folder created

---

## 🚀 Part 6: Push to GitHub (5 minutes)

### Step 20: Initialize Git

```bash
# Initialize git repository
git init

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/carzone-ecommerce.git
```

- [ ] Git initialized
- [ ] Remote added

### Step 21: Commit and Push

```bash
# Add all files
git add .

# Check what will be committed (should NOT see .env)
git status

# Commit
git commit -m "Initial commit: CarZone eCommerce platform

Features:
- Car shop with filtering
- Garage services booking
- Shopping cart
- User authentication
- Order management
- Service bookings
- Responsive design
"

# Push to GitHub
git branch -M main
git push -u origin main
```

- [ ] All files added
- [ ] `.env` is NOT in staged files
- [ ] Committed successfully
- [ ] Pushed to GitHub
- [ ] No errors

### Step 22: Verify on GitHub

- [ ] Go to your GitHub repository
- [ ] ✅ All files are there
- [ ] ✅ `.env` is NOT there
- [ ] ✅ Can see folder structure
- [ ] ✅ README.md is visible

---

## 🌐 Part 7: Deploy (Optional, 10 minutes)

### Option A: Deploy to Vercel

- [ ] Go to [vercel.com](https://vercel.com)
- [ ] Sign up with GitHub
- [ ] Click "New Project"
- [ ] Import `carzone-ecommerce` repository
- [ ] Add Environment Variables:
  - `VITE_SUPABASE_PROJECT_ID`
  - `VITE_SUPABASE_ANON_KEY`
- [ ] Click "Deploy"
- [ ] ✅ Deployment successful
- [ ] ✅ Live URL works
- [ ] Test the live site

### Option B: Deploy to Netlify

- [ ] Go to [netlify.com](https://netlify.com)
- [ ] Sign up with GitHub
- [ ] "Add new site" → "Import from Git"
- [ ] Select your repository
- [ ] Build settings:
  - Build command: `npm run build`
  - Publish directory: `dist`
- [ ] Add Environment Variables
- [ ] Deploy site
- [ ] ✅ Deployment successful
- [ ] Test the live site

---

## 🎉 Final Checklist

### Project Health Check

- [ ] ✅ All files copied
- [ ] ✅ All dependencies installed
- [ ] ✅ Local dev server works
- [ ] ✅ No TypeScript errors
- [ ] ✅ No console errors
- [ ] ✅ Builds successfully
- [ ] ✅ Pushed to GitHub
- [ ] ✅ `.env` is NOT on GitHub
- [ ] ✅ README updated with your info

### Feature Test

- [ ] ✅ Homepage loads
- [ ] ✅ Shop page shows cars
- [ ] ✅ Filtering works
- [ ] ✅ Car details page works
- [ ] ✅ Add to cart works
- [ ] ✅ Cart updates correctly
- [ ] ✅ Services page loads
- [ ] ✅ Sign up works
- [ ] ✅ Login works
- [ ] ✅ Dashboard shows data
- [ ] ✅ Orders can be placed
- [ ] ✅ Service bookings work

---

## 📝 Important Notes

### Security

⚠️ **Never commit these files:**
- `.env`
- `.env.local`
- `.env.production`

✅ **Always use environment variables in production**

### Troubleshooting Commands

```bash
# If modules not found
npm install

# If port already in use
npm run dev -- --port 3000

# If build fails
rm -rf node_modules package-lock.json
npm install
npm run build

# If TypeScript errors
npm run lint
```

### Getting Help

If you encounter issues:

1. Check the error message carefully
2. Look in browser console (F12)
3. Check terminal output
4. Review `.env` file has correct values
5. Verify all files are copied
6. Check `package.json` has all dependencies

---

## 🎊 Congratulations!

You've successfully:

- ✅ Created a GitHub repository
- ✅ Set up local development environment
- ✅ Copied all project files
- ✅ Configured Supabase
- ✅ Tested the application
- ✅ Pushed to GitHub
- ✅ (Optional) Deployed to production

Your CarZone eCommerce platform is now live! 🚗💨

---

## 📚 Next Steps

Now you can:

1. **Customize** - Update colors, add features, modify design
2. **Add features** - Payment integration, email notifications, reviews
3. **Optimize** - Performance improvements, SEO, accessibility
4. **Scale** - Add more cars, services, user features
5. **Share** - Show it off on LinkedIn, Twitter, portfolio

---

## 📞 Quick Reference

```bash
# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for errors
npm run lint

# Fresh start
rm -rf node_modules package-lock.json && npm install
```

---

## 🏆 You Did It!

Your project is complete and ready to showcase. Time to celebrate! 🎉

**Share your GitHub repo:**
- LinkedIn
- Twitter
- Portfolio
- Dev.to
- Reddit r/webdev

Good luck with your project! 🚀
