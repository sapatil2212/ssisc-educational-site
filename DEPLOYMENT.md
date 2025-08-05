# Deployment Guide

This guide provides comprehensive instructions for deploying the Sai Institute website to various platforms.

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn
- Git
- A hosting platform account (Vercel, Netlify, etc.)

### Build for Production
```bash
# Install dependencies
npm install

# Build the project
npm run build

# Preview the build locally
npm run preview
```

## 📦 Deployment Options

### 1. Vercel (Recommended)

Vercel is the recommended platform for React applications due to its excellent performance and developer experience.

#### Automatic Deployment
1. **Connect your GitHub repository**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your repository

2. **Configure the project**
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Deploy**
   - Vercel will automatically deploy on every push to main branch
   - Preview deployments are created for pull requests

#### Manual Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### Environment Variables
Add these to your Vercel project settings:
```
VITE_RAZORPAY_KEY_ID=your_razorpay_key
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_USER_ID=your_emailjs_user_id
```

### 2. Netlify

#### Automatic Deployment
1. **Connect your repository**
   - Go to [netlify.com](https://netlify.com)
   - Sign in with your GitHub account
   - Click "New site from Git"
   - Choose your repository

2. **Configure build settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `18` (or your preferred version)

3. **Deploy**
   - Netlify will automatically deploy on every push

#### Manual Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build the project
npm run build

# Deploy
netlify deploy --dir=dist --prod
```

### 3. GitHub Pages

#### Setup
1. **Add homepage to package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/repository-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

#### Configuration
- Go to repository Settings > Pages
- Set source to "GitHub Actions" or "Deploy from a branch"
- Choose the `gh-pages` branch

### 4. Firebase Hosting

#### Setup
1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```

4. **Configure firebase.json**
   ```json
   {
     "hosting": {
       "public": "dist",
       "ignore": [
         "firebase.json",
         "**/.*",
         "**/node_modules/**"
       ],
       "rewrites": [
         {
           "source": "**",
           "destination": "/index.html"
         }
       ]
     }
   }
   ```

5. **Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

### 5. AWS S3 + CloudFront

#### Setup
1. **Create S3 bucket**
   - Enable static website hosting
   - Set bucket policy for public read access

2. **Upload files**
   ```bash
   npm run build
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

3. **Configure CloudFront** (optional)
   - Create distribution pointing to S3 bucket
   - Configure custom domain and SSL certificate

## 🔧 Environment Configuration

### Development
Create a `.env.local` file:
```env
VITE_RAZORPAY_KEY_ID=your_development_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_USER_ID=your_user_id
```

### Production
Set these environment variables in your hosting platform:
```env
VITE_RAZORPAY_KEY_ID=your_production_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_USER_ID=your_user_id
```

## 🚀 Performance Optimization

### Build Optimization
```bash
# Analyze bundle size
npm run build -- --analyze

# Optimize images
# Use WebP format where possible
# Compress images before adding to assets
```

### CDN Configuration
- Enable gzip compression
- Set appropriate cache headers
- Use CDN for static assets

### SEO Optimization
- Add meta tags to all pages
- Configure Open Graph tags
- Set up Google Analytics
- Create sitemap.xml

## 🔒 Security Considerations

### HTTPS
- Always use HTTPS in production
- Configure SSL certificates
- Set up HSTS headers

### Content Security Policy
Add to your `index.html`:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://checkout.razorpay.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://api.emailjs.com;">
```

### Environment Variables
- Never commit sensitive data to Git
- Use environment variables for all secrets
- Rotate API keys regularly

## 📊 Monitoring and Analytics

### Google Analytics
Add to your `index.html`:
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

### Error Tracking
Consider adding error tracking services:
- Sentry
- LogRocket
- Bugsnag

## 🔄 Continuous Deployment

### GitHub Actions
The project includes a CI/CD pipeline that:
- Runs tests on every push
- Builds the project
- Deploys to staging on PR
- Deploys to production on merge to main

### Manual Deployment Checklist
- [ ] All tests pass
- [ ] Build completes successfully
- [ ] Environment variables are set
- [ ] SSL certificate is valid
- [ ] Domain is configured
- [ ] Analytics are tracking
- [ ] Error monitoring is active

## 🆘 Troubleshooting

### Common Issues

#### Build Failures
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### Environment Variables
- Ensure all required variables are set
- Check variable names match exactly
- Restart deployment after adding variables

#### Routing Issues
- Configure redirects for SPA routing
- Set up 404 page handling
- Test all routes after deployment

### Support
- Check the [GitHub Issues](https://github.com/yourusername/sai-institute-website/issues)
- Review deployment logs
- Contact the development team

## 📚 Additional Resources

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Deployment](https://create-react-app.dev/docs/deployment/)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)

---

**Need help with deployment? Create an issue or contact the development team! 🚀** 