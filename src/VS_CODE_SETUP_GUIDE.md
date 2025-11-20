# 🚀 CarZone - VS Code Setup Guide

Follow these steps to get your CarZone project running in VS Code.

---

## 📋 **STEP 1: Create Local Project Folder**

Open your terminal and run:

```bash
# Navigate to where you want to create the project (e.g., Desktop, Documents, etc.)
cd ~/Desktop  # Or wherever you want

# Create project folder
mkdir carzone-ecommerce
cd carzone-ecommerce

# Initialize Vite React TypeScript project
npm create vite@latest . -- --template react-ts
```

When asked to proceed, type **`y`** and press Enter.

---

## 📦 **STEP 2: Install Dependencies**

```bash
# Install core dependencies
npm install react-router-dom @supabase/supabase-js lucide-react date-fns

# Install UI dependencies  
npm install sonner@2.0.3 @radix-ui/react-dialog @radix-ui/react-slot class-variance-authority clsx tailwind-merge

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## 📁 **STEP 3: Create Folder Structure**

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

---

## 📂 **STEP 4: Open in VS Code**

```bash
# Open the project in VS Code
code .
```

If `code .` doesn't work, open VS Code manually and use **File → Open Folder** → select `carzone-ecommerce`

---

## 📄 **STEP 5: Copy Files from Figma Make**

You need to copy files from your Figma Make project to your local VS Code project.

### **Method A: Download from Figma Make (if available)**

1. Look for an **Export** or **Download** button in Figma Make
2. Download the entire project as a ZIP
3. Extract and copy all files to your local folder

### **Method B: Manual Copy (File by File)**

Open both Figma Make and VS Code side by side. Copy these files:

---

### **ROOT FILES** (in project root)

Copy from `SETUP_FILES/` in Figma Make:

| Figma Make File | → | Your Local File |
|----------------|---|-----------------|
| `SETUP_FILES/index.html` | → | `index.html` (replace existing) |
| `SETUP_FILES/vite.config.ts` | → | `vite.config.ts` (replace existing) |
| `SETUP_FILES/tailwind.config.js` | → | `tailwind.config.js` (replace existing) |
| `SETUP_FILES/tsconfig.json` | → | `tsconfig.json` (replace existing) |
| `SETUP_FILES/tsconfig.node.json` | → | `tsconfig.node.json` (create new) |

---

### **SRC FILES**

| Figma Make File | → | Your Local File |
|----------------|---|-----------------|
| `SETUP_FILES/src_main.tsx` | → | `src/main.tsx` (create new) |
| `App.tsx` | → | `src/App.tsx` (move to src folder) |

---

### **STYLES**

| Figma Make File | → | Your Local File |
|----------------|---|-----------------|
| `styles/globals.css` | → | `src/styles/globals.css` |

---

### **CONTEXTS**

| Figma Make File | → | Your Local File |
|----------------|---|-----------------|
| `contexts/AuthContext.tsx` | → | `src/contexts/AuthContext.tsx` |
| `contexts/CartContext.tsx` | → | `src/contexts/CartContext.tsx` |

---

### **COMPONENTS**

| Figma Make File | → | Your Local File |
|----------------|---|-----------------|
| `components/Navbar.tsx` | → | `src/components/Navbar.tsx` |
| `components/CarCard.tsx` | → | `src/components/CarCard.tsx` |
| `components/ServiceCard.tsx` | → | `src/components/ServiceCard.tsx` |
| `components/figma/ImageWithFallback.tsx` | → | `src/components/figma/ImageWithFallback.tsx` |

---

### **UI COMPONENTS** (Copy ALL files from components/ui/)

Copy all 50 files from `components/ui/` to `src/components/ui/`:

```
accordion.tsx, alert-dialog.tsx, alert.tsx, aspect-ratio.tsx, avatar.tsx, 
badge.tsx, breadcrumb.tsx, button.tsx, calendar.tsx, card.tsx, carousel.tsx, 
chart.tsx, checkbox.tsx, collapsible.tsx, command.tsx, context-menu.tsx, 
dialog.tsx, drawer.tsx, dropdown-menu.tsx, form.tsx, hover-card.tsx, 
input-otp.tsx, input.tsx, label.tsx, menubar.tsx, navigation-menu.tsx, 
pagination.tsx, popover.tsx, progress.tsx, radio-group.tsx, resizable.tsx, 
scroll-area.tsx, select.tsx, separator.tsx, sheet.tsx, sidebar.tsx, 
skeleton.tsx, slider.tsx, sonner.tsx, switch.tsx, table.tsx, tabs.tsx, 
textarea.tsx, toggle-group.tsx, toggle.tsx, tooltip.tsx, use-mobile.ts, 
utils.ts
```

---

### **PAGES** (Copy ALL 9 page files)

| Figma Make File | → | Your Local File |
|----------------|---|-----------------|
| `pages/Home.tsx` | → | `src/pages/Home.tsx` |
| `pages/Shop.tsx` | → | `src/pages/Shop.tsx` |
| `pages/CarDetail.tsx` | → | `src/pages/CarDetail.tsx` |
| `pages/Services.tsx` | → | `src/pages/Services.tsx` |
| `pages/Cart.tsx` | → | `src/pages/Cart.tsx` |
| `pages/Checkout.tsx` | → | `src/pages/Checkout.tsx` |
| `pages/Dashboard.tsx` | → | `src/pages/Dashboard.tsx` |
| `pages/Login.tsx` | → | `src/pages/Login.tsx` |
| `pages/Signup.tsx` | → | `src/pages/Signup.tsx` |

---

### **UTILS**

| Figma Make File | → | Your Local File |
|----------------|---|-----------------|
| `SETUP_FILES/src_utils_supabase_info.tsx` | → | `src/utils/supabase/info.tsx` |

---

### **SUPABASE BACKEND**

| Figma Make File | → | Your Local File |
|----------------|---|-----------------|
| `supabase/functions/server/index.tsx` | → | `supabase/functions/server/index.tsx` |

⚠️ **DO NOT COPY** `kv_store.tsx` - it's auto-generated

---

## 🔐 **STEP 6: Set Up Supabase Credentials**

### A. Get Your Supabase Credentials

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Open your project (or create new one)
3. Go to **Settings** → **API**
4. Copy:
   - **Project URL**: `https://xxxxxxxx.supabase.co`
   - Extract Project ID: `xxxxxxxx`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### B. Create `.env` File

In VS Code, create a new file in the **root** called `.env`:

```env
VITE_SUPABASE_PROJECT_ID=xxxxxxxx
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
```

Replace with YOUR actual credentials!

---

## ✅ **STEP 7: Verify Your File Structure**

Your VS Code project should look like this:

```
carzone-ecommerce/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── .env                    ← YOU CREATED THIS
├── .gitignore
├── postcss.config.js
├── src/
│   ├── main.tsx           ← YOU CREATED THIS
│   ├── App.tsx
│   ├── components/
│   │   ├── ui/            ← 50 files
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   ├── Navbar.tsx
│   │   ├── CarCard.tsx
│   │   └── ServiceCard.tsx
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   └── CartContext.tsx
│   ├── pages/             ← 9 files
│   │   ├── Home.tsx
│   │   ├── Shop.tsx
│   │   ├── CarDetail.tsx
│   │   ├── Services.tsx
│   │   ├── Cart.tsx
│   │   ├── Checkout.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   └── Signup.tsx
│   ├── styles/
│   │   └── globals.css
│   └── utils/
│       └── supabase/
│           └── info.tsx
├── supabase/
│   └── functions/
│       └── server/
│           └── index.tsx
└── node_modules/          ← Created by npm install
```

---

## 🚀 **STEP 8: Run Your Project**

In VS Code terminal (or external terminal):

```bash
# Make sure you're in the carzone-ecommerce folder
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## 🌐 **STEP 9: Open in Browser**

1. Hold **Cmd** (Mac) or **Ctrl** (Windows/Linux)
2. Click on `http://localhost:5173/`
3. Your CarZone app should open! 🎉

---

## ✅ **STEP 10: Test Everything**

### Test Checklist:

- [ ] Home page loads with hero section
- [ ] Can navigate to Shop
- [ ] Cars display with images
- [ ] Can filter by brand
- [ ] Can click a car to see details
- [ ] Can add to cart
- [ ] Cart icon shows item count
- [ ] Can go to Services page
- [ ] Can click Sign Up
- [ ] No errors in browser console (F12)

### Test User Flow:

1. **Click "Sign Up"**
   - Name: Test User
   - Email: test@example.com
   - Password: test123456
   - Click "Create Account"

2. **You should be redirected to Dashboard**
   - See your name
   - See stats (0 orders, 0 bookings)

3. **Go to Shop**
   - Click on a car
   - Add to cart
   - Go to cart
   - Proceed to checkout

4. **Fill checkout form**
   - Fill in all fields
   - Click "Place Order"

5. **Check Dashboard**
   - Should see your order!

---

## 🐛 **Troubleshooting**

### Problem: `npm run dev` shows errors

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Problem: "Module not found" errors

**Solution:**
- Check that all files are copied to correct locations
- Verify folder structure matches the example above
- Make sure `src/main.tsx` exists

### Problem: Supabase errors

**Solution:**
- Check `.env` file exists in root
- Verify credentials are correct
- Make sure no extra spaces in `.env` file

### Problem: Blank page, no errors

**Solution:**
- Open browser console (F12)
- Check for JavaScript errors
- Verify `src/main.tsx` is importing `App` correctly

### Problem: Images not loading

**Solution:**
- Check internet connection (images from Unsplash)
- Verify `ImageWithFallback.tsx` exists

---

## 🎯 **Next Steps After It's Running**

### 1. Push to GitHub

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: CarZone eCommerce platform"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/carzone-ecommerce.git

# Push
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Add environment variables:
   - `VITE_SUPABASE_PROJECT_ID`
   - `VITE_SUPABASE_ANON_KEY`
6. Click "Deploy"
7. Done! 🎉

---

## 📝 **Quick Commands Reference**

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for errors
npm run lint

# Install all dependencies
npm install

# Fresh install
rm -rf node_modules package-lock.json && npm install
```

---

## 🎉 **You're All Set!**

Your CarZone eCommerce platform should now be running in VS Code!

If you encounter any issues, check:
1. All files are copied
2. `.env` file has correct credentials
3. `npm install` completed successfully
4. No TypeScript errors in terminal

**Enjoy coding! 🚗💨**
