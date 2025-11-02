# 🚀 Vercel Deployment Guide

## 📋 Prerequisites

- Vercel account
- GitHub account (recommended)
- Your code ready in a GitHub repository

## 🔧 Deployment Steps

### 1. **Push to GitHub**

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Ready for Vercel deployment"

# Add remote and push
git remote add origin https://github.com/yourusername/valorant-edits-marketplace.git
git branch -M main
git push -u origin main
```

### 2. **Deploy to Vercel**

#### Option A: Using Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

#### Option B: Using Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Select the `ailearning` folder
5. Configure deployment settings
6. Click "Deploy"

### 3. **Configure Environment Variables**

In Vercel Dashboard → Project Settings → Environment Variables:

```bash
# Required Variables
VITE_API_URL=https://your-app-name.vercel.app/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key

# Optional Variables
VITE_ENABLE_ANALYTICS=true
VITE_STRIPE_TEST_MODE=true
```

## ⚙️ Vercel Configuration

Your `vercel.json` file is already configured with:

- ✅ **Framework**: Vite
- ✅ **Build Command**: `npm run build`
- ✅ **Output Directory**: `dist`
- ✅ **API Routes**: Serverless functions in `/api` folder
- ✅ **Security Headers**: XSS protection, frame options
- ✅ **CORS Configuration**: For API access

## 🌐 Domain Configuration

### Custom Domain Setup

1. In Vercel Dashboard → Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed by Vercel
4. Wait for SSL certificate provisioning

### Environment Variables

Set these in Vercel Dashboard:

```bash
# API Configuration
VITE_API_URL=https://your-domain.com/api

# Stripe Configuration
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_live_key

# Analytics
VITE_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
VITE_ENABLE_ANALYTICS=true
```

## 🔍 Testing Deployment

### Health Check
```bash
curl https://your-app-name.vercel.app/api/health
```

### Frontend Test
- Visit `https://your-app-name.vercel.app`
- Check all pages load correctly
- Test responsive design on mobile/desktop
- Verify API integration works

### API Endpoints Test
```bash
# Test templates API
curl https://your-app-name.vercel.app/api/templates

# Test auth API
curl -X POST https://your-app-name.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"identifier":"user@example.com","password":"password123"}'
```

## 📊 Performance Optimization

### Vercel Analytics
- Enable in Project Settings → Analytics
- Monitor Core Web Vitals
- Track user interactions

### Image Optimization
- Images automatically optimized by Vercel
- Use WebP format when possible
- Implement lazy loading for galleries

### Caching Strategy
- Static assets cached at CDN edge
- API responses cached appropriately
- Browser caching headers configured

## 🔐 Security Configuration

### HTTPS
- Automatic SSL certificate
- Force HTTPS redirection
- Secure cookies configuration

### Security Headers
```javascript
// Already configured in vercel.json
{
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block"
}
```

### Rate Limiting
- Built-in Vercel rate limiting
- Custom rate limits in API functions
- DDoS protection included

## 📱 Mobile Optimization

### Responsive Design
- Mobile-first CSS approach
- Touch-friendly interface
- Optimized for all screen sizes

### Performance
- Code splitting by route
- Lazy loading for images
- Service worker for offline support

## 🐛 Troubleshooting

### Common Issues

1. **Build Fails**
   ```bash
   # Clear dependencies
   rm -rf node_modules package-lock.json
   npm install

   # Check for syntax errors
   npm run lint
   ```

2. **API Not Working**
   ```bash
   # Check API function deployment
   vercel logs

   # Test health endpoint
   curl https://your-app-name.vercel.app/api/health
   ```

3. **Environment Variables Missing**
   - Check Vercel Dashboard → Environment Variables
   - Ensure correct variable names
   - Redeploy after changes

4. **Images Not Loading**
   - Check image paths in production
   - Verify image optimization settings
   - Test with different image formats

### Debug Mode

Add debug logging:
```javascript
// In your API functions
console.log('Request received:', req.method, req.url);
console.log('Environment:', process.env.NODE_ENV);
```

## 📈 Scaling

### Automatic Scaling
- Vercel automatically scales with traffic
- Edge caching for global performance
- Serverless functions scale independently

### Database Scaling
- Use MongoDB Atlas for automatic scaling
- Implement connection pooling
- Consider read replicas for high traffic

### Monitoring
- Vercel Analytics for performance
- Error tracking in API functions
- Custom monitoring with services like Sentry

## 🔄 Continuous Deployment

### GitHub Integration
- Automatic deployments on main branch push
- Preview deployments for pull requests
- Rollback to previous versions

### Deployment Workflow
```yaml
# .github/workflows/deploy.yml (optional)
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
```

## 💡 Pro Tips

### 1. **Optimize Images**
- Use WebP format when possible
- Implement responsive images
- Add alt text for SEO

### 2. **SEO Optimization**
- Meta tags already configured
- Implement structured data
- Add sitemap.xml

### 3. **Analytics Setup**
- Google Analytics 4 integration
- Vercel Analytics for performance
- Custom event tracking

### 4. **Error Monitoring**
- Implement error boundaries
- Add logging for debugging
- Set up alerting

### 5. **Performance Budgets**
- Core Web Vitals targets
- Bundle size monitoring
- Image size optimization

## 🎉 Success Criteria

Your deployment is successful when:

- ✅ **Frontend loads** at your domain
- ✅ **All pages work** correctly
- ✅ **Mobile responsive** design works
- ✅ **API endpoints** respond correctly
- ✅ **Authentication** flow works
- ✅ **File uploads** function properly
- ✅ **No console errors** on production
- ✅ **Performance score** > 90

## 🆘 Support

### Vercel Documentation
- [Vercel Docs](https://vercel.com/docs)
- [Framework Guides](https://vercel.com/frameworks)
- [API Reference](https://vercel.com/docs/api)

### Community Support
- [Vercel Discord](https://vercel.com/discord)
- [GitHub Issues](https://github.com/vercel/vercel/issues)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/vercel)

---

**🚀 Your Valorant Edits Marketplace is now live on Vercel!**