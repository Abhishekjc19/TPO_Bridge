# TPO Bridge - Deployment Guide

## 🚀 Quick Deployment Options

### Option 1: Netlify (Recommended - Easiest)

#### Method A: Drag & Drop
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag the entire `TPO_bridge` folder
3. Your site is live! (e.g., `random-name-123.netlify.app`)
4. Optional: Configure custom domain in Netlify settings

#### Method B: Git Integration
1. Push code to GitHub/GitLab
2. Go to [Netlify](https://app.netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Deploy settings are auto-detected from `netlify.toml`
6. Click "Deploy site"

**Custom Domain Setup:**
```bash
# In Netlify Dashboard
1. Domain settings → Add custom domain
2. Add: www.tpobridge.com
3. Configure DNS:
   - A Record: @ → 75.2.60.5
   - CNAME: www → your-site.netlify.app
```

### Option 2: Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
cd TPO_bridge
vercel
```

3. Follow prompts:
```
? Set up and deploy? Yes
? Which scope? Your username
? Link to existing project? No
? What's your project's name? tpo-bridge
? In which directory is your code? ./
? Override settings? No
```

4. Your site is live!

**Custom Domain:**
```bash
vercel domains add tpobridge.com
vercel domains add www.tpobridge.com
```

### Option 3: GitHub Pages

1. Create repository: `your-username/tpobridge`

2. Push code:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/tpobridge.git
git push -u origin main
```

3. Enable GitHub Pages:
   - Repository Settings → Pages
   - Source: main branch
   - Folder: / (root)
   - Save

4. Site live at: `https://your-username.github.io/tpobridge/`

**Custom Domain:**
- Add `CNAME` file with your domain
- Configure DNS A records:
```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

### Option 4: AWS S3 + CloudFront

1. Create S3 bucket:
```bash
aws s3 mb s3://tpobridge.com
```

2. Configure bucket for static hosting:
```bash
aws s3 website s3://tpobridge.com/ --index-document index.html --error-document index.html
```

3. Upload files:
```bash
aws s3 sync . s3://tpobridge.com/ --exclude ".git/*" --exclude "README.md"
```

4. Set public read policy:
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::tpobridge.com/*"
  }]
}
```

5. Create CloudFront distribution for HTTPS and CDN

### Option 5: Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
firebase login
```

2. Initialize:
```bash
firebase init hosting
? What do you want to use as your public directory? .
? Configure as a single-page app? Yes
? Set up automatic builds? No
```

3. Deploy:
```bash
firebase deploy
```

### Option 6: Azure Static Web Apps

1. Install Azure CLI:
```bash
npm install -g @azure/static-web-apps-cli
```

2. Deploy:
```bash
swa deploy . --env production
```

Or use Azure Portal:
- Create Static Web App
- Connect to GitHub
- Auto-deploy on push

---

## 🔧 Pre-Deployment Checklist

### 1. Update Configuration
- [ ] Replace `tpobridge.com` with your actual domain in:
  - `index.html` (meta tags, canonical URL)
  - `sitemap.xml` (all URLs)
  - `robots.txt` (sitemap URL)

### 2. SEO Setup
- [ ] Google Search Console verification
- [ ] Submit sitemap: `https://yourdomain.com/sitemap.xml`
- [ ] Google Analytics setup
- [ ] Facebook Pixel (if needed)

### 3. Performance Optimization
- [ ] Compress images (use TinyPNG or ImageOptim)
- [ ] Minify CSS & JS (optional, already optimized)
- [ ] Enable Gzip/Brotli compression (automatic on most platforms)
- [ ] Test with Google PageSpeed Insights

### 4. Security
- [ ] HTTPS enabled (automatic on Netlify/Vercel)
- [ ] Security headers configured
- [ ] No sensitive data in code
- [ ] Update CSP headers if needed

### 5. Testing
- [ ] Test on Chrome, Firefox, Safari, Edge
- [ ] Test on mobile devices (iOS, Android)
- [ ] Check responsive design at all breakpoints
- [ ] Verify all links work
- [ ] Test forms
- [ ] Check console for errors

---

## 📊 Post-Deployment Setup

### Google Analytics
Add to `<head>` in `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Google Search Console
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add property: `https://tpobridge.com`
3. Verify ownership (HTML meta tag or file upload)
4. Submit sitemap: `https://tpobridge.com/sitemap.xml`

### Facebook Open Graph Debugger
1. Test URL: [Facebook Debugger](https://developers.facebook.com/tools/debug/)
2. Enter: `https://tpobridge.com`
3. Click "Scrape Again" to refresh cache

### Twitter Card Validator
1. Test URL: [Twitter Validator](https://cards-dev.twitter.com/validator)
2. Enter: `https://tpobridge.com`
3. Verify card displays correctly

---

## 🎯 DNS Configuration

### For Netlify
```
Type    Name    Value
A       @       75.2.60.5
CNAME   www     your-site.netlify.app
```

### For Vercel
```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     cname.vercel-dns.com
```

### For GitHub Pages
```
Type    Name    Value
A       @       185.199.108.153
A       @       185.199.109.153
A       @       185.199.110.153
A       @       185.199.111.153
CNAME   www     your-username.github.io
```

---

## 📈 Monitoring & Analytics

### Performance Monitoring
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
- Lighthouse CI

### Uptime Monitoring
- UptimeRobot (free)
- Pingdom
- StatusCake
- Better Uptime

### Error Tracking
- Sentry
- LogRocket
- Bugsnag
- Rollbar

---

## 🔄 Continuous Deployment

### GitHub Actions (Auto-deploy on push)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v1.2
        with:
          publish-dir: '.'
          production-deploy: true
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

---

## 🚨 Troubleshooting

### Issue: 404 on refresh
**Solution**: Add redirect rules (already in `netlify.toml` and `vercel.json`)

### Issue: Images not loading
**Solution**: Check image paths are correct and files exist

### Issue: Slow loading
**Solution**: 
- Compress images
- Enable CDN
- Check network throttling

### Issue: Mixed content warning
**Solution**: Ensure all assets use HTTPS

---

## 📞 Support

Need help deploying?
- Email: sales@tpobridge.com
- Phone: +91 (800) 123-4567

---

**Your site should now be live! 🎉**

Example URLs after deployment:
- Netlify: `https://tpobridge.netlify.app`
- Vercel: `https://tpobridge.vercel.app`
- Custom: `https://www.tpobridge.com`
