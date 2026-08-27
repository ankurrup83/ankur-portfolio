# 🚀 Ankur Singh Portfolio

A modern, cyberpunk-themed portfolio website built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

![Portfolio Preview](https://img.shields.io/badge/Status-Ready%20to%20Deploy-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-15.3.0-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

---

## 📋 Table of Contents

1. [Features](#-features)
2. [Tech Stack](#-tech-stack)
3. [Project Structure](#-project-structure)
4. [Quick Start](#-quick-start)
5. [Deployment to GitHub Pages](#-deployment-to-github-pages)
6. [Customization](#-customization)
7. [Troubleshooting](#-troubleshooting)

---

## ✨ Features

- 🎨 **Cyberpunk Theme** - Neon glow effects, grid backgrounds, and futuristic design
- ⚡ **Lightning Fast** - Built with Next.js 15 and React 19
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🎬 **Smooth Animations** - Framer Motion powered transitions
- ♿ **Accessible** - Keyboard navigation and screen reader friendly
- 🔍 **SEO Optimized** - Meta tags and Open Graph support
- 📧 **Contact Form** - Direct email integration

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 15 | React framework with App Router |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations |
| React Icons | Icon library |

---

## 📁 Project Structure

```
ankur-portfolio/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with fonts
│   └── page.tsx            # Main page component
├── components/             # React components
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section with typing effect
│   ├── About.tsx           # About me section
│   ├── Skills.tsx          # Skills grid
│   ├── Experience.tsx      # Work experience timeline
│   ├── Projects.tsx        # Project cards
│   ├── Contact.tsx         # Contact form
│   ├── Footer.tsx          # Footer
│   └── FloatingAvatar.tsx  # Back to top button
├── lib/                    # Utilities & data
│   └── data.ts             # Portfolio content (EDIT THIS!)
├── styles/                 # Stylesheets
│   └── globals.css         # Cyberpunk theme CSS
├── public/                 # Static assets
│   └── avatar.png          # Your profile picture
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Pages deployment
├── package.json            # Dependencies
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** installed ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Git** installed ([Download](https://git-scm.com/))

### Step 1: Install Dependencies

```bash
# Navigate to the portfolio folder
cd /Users/ankur/Desktop/ankur-portfolio

# Install all packages
npm install
```

### Step 2: Run Development Server

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 3: Build for Production

```bash
# Create production build
npm run build
```

The static site will be generated in the `out/` folder.

---

## 🌐 Deployment to GitHub Pages

### Option 1: Automatic Deployment (Recommended)

**The easiest way! Just push to GitHub and it deploys automatically.**

#### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **+** icon → **New repository**
3. Name it: `ankur-portfolio` (or any name you want)
4. Leave it **Public**
5. **Don't** initialize with README (we have our own)
6. Click **Create repository**

#### Step 2: Push Your Code

```bash
# Navigate to portfolio folder
cd /Users/ankur/Desktop/ankur-portfolio

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Ankur Singh Portfolio"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/ankur-portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (in left sidebar)
3. Under **Build and deployment**:
   - Source: **GitHub Actions**
4. Wait 2-3 minutes for the first deployment

#### Step 4: Access Your Site

Your portfolio will be live at:
```
https://YOUR_USERNAME.github.io/ankur-portfolio/
```

---

### Option 2: Manual Deployment

If you prefer to build locally:

```bash
# Build the site
npm run build

# The 'out' folder contains your static site
# Upload these files to any hosting service
```

---

## ⚙️ Customization

### 🔧 Edit Your Information

All your portfolio data is in one file: **`lib/data.ts`**

#### Personal Info
```typescript
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  email: "your@email.com",
  phone: "+91 XXXXX XXXXX",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
};
```

#### Skills
```typescript
export const skills = [
  {
    category: "Category Name",
    icon: "🎯",
    items: ["Skill 1", "Skill 2", "Skill 3"],
  },
  // Add more...
];
```

#### Experience
```typescript
export const experiences = [
  {
    company: "Company Name",
    role: "Your Role",
    duration: "Start – End",
    highlights: [
      "Achievement 1",
      "Achievement 2",
    ],
  },
  // Add more...
];
```

#### Projects
```typescript
export const projects = [
  {
    name: "Project Name",
    description: "Short description",
    tech: ["React", "Node.js"],
    link: "https://project-link.com",
  },
  // Add more...
];
```

### 🖼 Add Your Photo

1. Save your photo as `avatar.png`
2. Place it in the `public/` folder
3. The site will automatically use it!

### 🎨 Change Colors

Edit the CSS variables in `styles/globals.css`:

```css
:root {
  --accent-cyan: #00ffff;    /* Main cyan color */
  --accent-pink: #ff006e;    /* Secondary pink color */
  --bg-primary: #0a0a0f;     /* Background color */
  /* ... more colors */
}
```

### 📝 Update Repository Name

If your repository name is different, update `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  basePath: '/YOUR-REPO-NAME',
  assetPrefix: '/YOUR-REPO-NAME/',
};
```

---

## 🔧 Troubleshooting

### Problem: "npm: command not found"

**Solution:** Install Node.js from https://nodejs.org/

### Problem: "Permission denied" when running npm

**Solution:**
```bash
sudo chown -R $USER /usr/local/lib/node_modules
```

### Problem: Site shows 404 after deployment

**Solutions:**
1. Check if GitHub Pages is enabled (Settings → Pages)
2. Make sure `basePath` in `next.config.ts` matches your repo name
3. Wait a few minutes for deployment to complete

### Problem: Styles not loading

**Solution:** Clear browser cache or try incognito mode

### Problem: Build fails

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

---

## 📞 Need Help?

If you run into any issues:
1. Check the error message carefully
2. Search the error on Google
3. Check [Next.js Documentation](https://nextjs.org/docs)
4. Check [GitHub Pages Documentation](https://docs.github.com/en/pages)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Credits

- Design inspired by cyberpunk aesthetics
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Fonts: Orbitron, Inter, JetBrains Mono

---

**Made with 💜 by Ankur Singh**
