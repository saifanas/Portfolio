# Quick Start Guide 🚀

Get your portfolio live in minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Test Locally

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Step 3: Deploy (Choose One)

### Option A: Vercel (Easiest - Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"
6. Done! Your site is live! 🎉

**Or use Vercel CLI:**
```bash
npm install -g vercel
vercel
```

### Option B: Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist` folder
4. Done! 🎉

**Or use Netlify CLI:**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Option C: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/saif-portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/saif-portfolio/'
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## Step 4: Enable Contact Form

1. Go to [web3forms.com](https://web3forms.com)
2. Sign up (free)
3. Get your access key
4. Open `src/App.jsx`
5. Find line ~61 and replace:
   ```javascript
   access_key: 'YOUR_WEB3FORMS_ACCESS_KEY'
   ```
   with your actual key

## Need Help?

Check the main [README.md](README.md) for detailed instructions!

---

**Quick Tips:**
- ✅ Vercel = Fastest deployment (recommended)
- ✅ Netlify = Great alternative with drag-and-drop
- ✅ GitHub Pages = Free hosting on GitHub
- ✅ All options support custom domains

**Common Issues:**
- Build fails? Make sure Node.js v18+ is installed
- Form not working? Add your Web3Forms key
- Styles broken? Run `npm install` again
