# 🖥️ CarZone - Terminal Commands (Copy & Paste)

All commands you need to copy and paste into your terminal.

---

## 📦 **SETUP COMMANDS** (Run these in order)

### 1. Create Project Folder

```bash
# Navigate to where you want the project (change as needed)
cd ~/Desktop

# Create and enter project folder
mkdir carzone-ecommerce
cd carzone-ecommerce
```

---

### 2. Initialize Vite Project

```bash
# Create React TypeScript project
npm create vite@latest . -- --template react-ts
```

When asked to proceed, type: **`y`**

---

### 3. Install Dependencies (All at Once)

```bash
# Install all dependencies in one command
npm install react-router-dom @supabase/supabase-js lucide-react date-fns sonner@2.0.3 @radix-ui/react-dialog @radix-ui/react-slot class-variance-authority clsx tailwind-merge -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p
```

---

### 4. Create Folder Structure

```bash
# Create all folders at once
mkdir -p src/components/ui src/components/figma src/contexts src/pages src/styles src/utils/supabase supabase/functions/server
```

---

### 5. Open in VS Code

```bash
# Open project in VS Code
code .
```

If `code .` doesn't work:
- Open VS Code manually
- **File** → **Open Folder**
- Select `carzone-ecommerce`

---

## 📋 **QUICK FILE COPY CHECKLIST**

After running the above commands, copy these files from Figma Make:

### ✅ **Essential Files** (Must Copy)

```
Figma Make                          → Local VS Code
────────────────────────────────────────────────────────────
SETUP_FILES/index.html              → index.html
SETUP_FILES/vite.config.ts          → vite.config.ts
SETUP_FILES/tailwind.config.js      → tailwind.config.js
SETUP_FILES/tsconfig.json           → tsconfig.json
SETUP_FILES/tsconfig.node.json      → tsconfig.node.json
SETUP_FILES/src_main.tsx            → src/main.tsx
SETUP_FILES/src_utils_supabase_info.tsx → src/utils/supabase/info.tsx

App.tsx                             → src/App.tsx
styles/globals.css                  → src/styles/globals.css

contexts/AuthContext.tsx            → src/contexts/AuthContext.tsx
contexts/CartContext.tsx            → src/contexts/CartContext.tsx

components/Navbar.tsx               → src/components/Navbar.tsx
components/CarCard.tsx              → src/components/CarCard.tsx
components/ServiceCard.tsx          → src/components/ServiceCard.tsx
components/figma/ImageWithFallback.tsx → src/components/figma/ImageWithFallback.tsx

components/ui/*  (ALL 50 FILES)     → src/components/ui/*

pages/*  (ALL 9 FILES)              → src/pages/*
  - Home.tsx
  - Shop.tsx
  - CarDetail.tsx
  - Services.tsx
  - Cart.tsx
  - Checkout.tsx
  - Dashboard.tsx
  - Login.tsx
  - Signup.tsx

supabase/functions/server/index.tsx → supabase/functions/server/index.tsx
```

---

## 🔐 **CREATE .ENV FILE**

In VS Code, create a new file in the root called `.env`

```env
VITE_SUPABASE_PROJECT_ID=your-project-id
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**Get these values from:**
1. [supabase.com/dashboard](https://supabase.com/dashboard)
2. Open your project
3. **Settings** → **API**
4. Copy Project URL and anon key

---

## ✅ **VERIFY INSTALLATION**

```bash
# Check that dependencies are installed
npm list react react-router-dom @supabase/supabase-js

# Should show versions, not errors
```

---

## 🚀 **RUN THE PROJECT**

```bash
# Start development server
npm run dev
```

**Expected output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

Open browser to: **http://localhost:5173**

---

## 🧪 **TEST BUILD**

```bash
# Build for production
npm run build

# Should complete without errors
# Creates 'dist' folder
```

---

## 🔄 **TROUBLESHOOTING COMMANDS**

### If you get errors:

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Or use npm cache clean
npm cache clean --force
npm install
```

### If port 5173 is in use:

```bash
# Run on different port
npm run dev -- --port 3000
```

### Check for TypeScript errors:

```bash
# Run linter
npm run lint
```

---

## 📤 **GIT COMMANDS** (After project is working)

### Initialize Git

```bash
# Initialize repository
git init

# Check git status
git status
```

### Add and Commit

```bash
# Stage all files
git add .

# Commit
git commit -m "Initial commit: CarZone eCommerce platform

Features:
- Car shop with filtering and cart
- Garage services booking
- User authentication and dashboard
- Supabase backend
- Responsive design"
```

### Push to GitHub

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/carzone-ecommerce.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Check remote URL

```bash
# Verify remote is correct
git remote -v
```

---

## 🌐 **DEPLOYMENT COMMANDS**

### Build for production

```bash
# Create production build
npm run build

# Test production build locally
npm run preview
```

This creates a `dist/` folder that you can deploy to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting

---

## 📊 **USEFUL COMMANDS**

```bash
# Check Node version
node --version

# Check npm version
npm --version

# List all dependencies
npm list --depth=0

# Update dependencies
npm update

# Check for outdated packages
npm outdated

# Install specific package
npm install package-name

# Uninstall package
npm uninstall package-name

# View package.json scripts
npm run
```

---

## 🔍 **DEBUGGING COMMANDS**

```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear npm cache
npm cache clean --force

# Verify npm cache
npm cache verify

# Check for conflicting packages
npm ls

# Run in verbose mode
npm run dev --verbose
```

---

## 📝 **VS CODE TERMINAL SHORTCUTS**

- **Open Terminal**: `` Ctrl + ` `` or `Cmd + `
- **New Terminal**: `Ctrl + Shift + ` `
- **Clear Terminal**: `clear` or `cls` (Windows)
- **Stop Server**: `Ctrl + C`

---

## 🎯 **QUICK START SEQUENCE** (Copy all at once)

```bash
# 1. Create project
cd ~/Desktop
mkdir carzone-ecommerce
cd carzone-ecommerce

# 2. Initialize
npm create vite@latest . -- --template react-ts

# 3. Install (press 'y' when asked)
npm install react-router-dom @supabase/supabase-js lucide-react date-fns sonner@2.0.3 @radix-ui/react-dialog @radix-ui/react-slot class-variance-authority clsx tailwind-merge -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 4. Create folders
mkdir -p src/components/ui src/components/figma src/contexts src/pages src/styles src/utils/supabase supabase/functions/server

# 5. Open in VS Code
code .
```

**Then:**
1. Copy all files from Figma Make (see checklist above)
2. Create `.env` file with Supabase credentials
3. Run `npm run dev`
4. Open http://localhost:5173

---

## ✅ **SUCCESS INDICATORS**

You'll know it's working when:

✅ No errors in terminal  
✅ Server shows "ready" message  
✅ Browser opens to localhost:5173  
✅ CarZone homepage displays  
✅ Can navigate between pages  
✅ Can add items to cart  
✅ No console errors (F12)  

---

## 🎉 **YOU'RE DONE!**

Your CarZone project is now running in VS Code!

**Next steps:**
- Test all features
- Customize the design
- Add more cars/services
- Deploy to production
- Push to GitHub

**Happy coding! 🚗💨**
