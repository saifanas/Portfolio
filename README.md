# Saif Anas - DevOps Engineer Portfolio 🚀

A modern, creative portfolio showcasing DevOps projects, skills, and experience built with React, Vite, and Tailwind CSS.

## ✨ Features

- 🎨 Creative animations and visual effects
- 📱 Fully responsive design
- 🔧 Terminal-style command preview
- 📧 Working contact form
- 🔗 GitHub project links
- ⚡ Lightning-fast performance with Vite
- 🎯 SEO optimized

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Web3Forms** - Contact form backend

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Contact Form (Optional)

To enable the contact form:

1. Go to [Web3Forms](https://web3forms.com)
2. Sign up for a free account
3. Get your access key
4. Open `src/App.jsx`
5. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your actual key (line ~61)

```javascript
access_key: 'your-actual-key-here',
```

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see your portfolio!

### 4. Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

## 🌐 Deployment Options

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Or use Vercel Dashboard:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Vite and deploy

### Deploy to Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod --dir=dist
   ```

**Or use Netlify Dashboard:**
- Go to [netlify.com](https://netlify.com)
- Drag and drop the `dist` folder
- Or connect your GitHub repository

### Deploy to GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json:**
   ```json
   {
     "homepage": "https://yourusername.github.io/repository-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Add base to vite.config.js:**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/repository-name/'
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

### Deploy to AWS S3 + CloudFront

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Create S3 bucket** (via AWS Console or CLI)

3. **Upload dist folder:**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name
   ```

4. **Enable static website hosting** on S3

5. **(Optional)** Set up CloudFront for CDN

### Deploy to Railway

1. **Create `railway.toml`:**
   ```toml
   [build]
   builder = "NIXPACKS"
   
   [deploy]
   startCommand = "npm run preview"
   ```

2. **Connect to Railway:**
   - Go to [railway.app](https://railway.app)
   - Connect GitHub repository
   - Deploy automatically

## 🎨 Customization

### Update Personal Information

Edit `src/App.jsx` and update:

- Name and title
- GitHub, LinkedIn, Email links
- Projects information
- Skills and experience
- Certifications
- Education details

### Change Color Scheme

The portfolio uses orange/red gradients. To change:

1. Find all instances of `orange` and `red` in `src/App.jsx`
2. Replace with your preferred Tailwind colors
3. Update gradient classes like `from-orange-400 to-red-500`

### Add More Projects

In `src/App.jsx`, add new objects to the `projects` array:

```javascript
{
  title: "Project Name",
  subtitle: "Project Subtitle",
  category: "Category",
  description: "Description...",
  tech: ["Tech1", "Tech2"],
  color: "from-color-500 to-color-600",
  date: "Month Year",
  github: "https://github.com/...",
  highlights: ["Point 1", "Point 2"]
}
```

## 📁 Project Structure

```
saif-portfolio/
├── public/              # Static assets
├── src/
│   ├── App.jsx         # Main portfolio component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind configuration
└── README.md          # This file
```

## 🐛 Troubleshooting

### Build fails
- Make sure Node.js version is 18 or higher
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Contact form not working
- Ensure you've replaced the Web3Forms access key
- Check browser console for errors
- Verify form fields are filled correctly

### Styling issues
- Clear browser cache
- Run `npm run build` again
- Check if Tailwind classes are correct

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

- **Email:** saifanask@gmail.com
- **GitHub:** [@saifanas](https://github.com/saifanas)
- **LinkedIn:** [saifanask](https://linkedin.com/in/saifanask)

---

Built with ❤️ by Saif Anas
