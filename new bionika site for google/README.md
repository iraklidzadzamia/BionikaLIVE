# Bionika Veterinary Clinic Website

Modern, SEO-optimized veterinary clinic website for Bionika Vet Clinic in Tbilisi, Georgia.

## 🚀 Features

- **Pure HTML5, CSS3, Vanilla JavaScript** - No frameworks, maximum speed
- **Fully Responsive** - Mobile-first design, works on all devices
- **SEO Optimized** - Complete meta tags, Schema.org markup, sitemap
- **Fast Loading** - Optimized for <2 second load times
- **WhatsApp Integration** - Floating WhatsApp button for easy bookings
- **Multilingual Content** - English, Russian, and Georgian text
- **Accessible** - WCAG 2.1 Level AA compliant

## 📁 File Structure

```
/
├── index.html              # Home page
├── dentistry.html          # Veterinary Dentistry page
├── vaccination.html        # Vaccination services page
├── pet-passport.html       # Pet Passport & Microchipping page
├── surgery.html            # Surgery services page
├── robots.txt              # Search engine instructions
├── sitemap.xml             # XML sitemap for SEO
├── css/
│   └── styles.css          # Main stylesheet (all styles)
├── js/
│   └── main.js             # Main JavaScript file
└── images/
    └── logo.svg             # Bionika brand logo

```

## 🎨 Brand Colors

- **Primary Teal:** `#3FA9A2` (from logo)
- **Accent Teal:** `#5FBDB5`
- **WhatsApp Green:** `#25D366`
- **Dark Text:** `#2C3E50`
- **Light Background:** `#F8F9FA`

## 📝 Customization Guide

### 1. Replace Logo

Replace the logo placeholder in all HTML files:

```html
<!-- Find this in header: -->
<img src="images/logo.svg" alt="Bionika Veterinary Clinic logo" class="logo-image">

<!-- Replace with: -->
<img src="images/logo.png" alt="Bionika Veterinary Clinic" width="200" height="80">
```

Upload your logo to the `images/` folder.

### 2. Update Google Maps

In [index.html:399](index.html#L399), replace the Google Maps embed URL with your actual clinic location:

```html
<iframe src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE_HERE"
```

To get your embed code:
1. Go to Google Maps
2. Search for "63 Beri Gabriel Salosi Avenue, Tbilisi"
3. Click "Share" → "Embed a map"
4. Copy the iframe code

### 3. Add Real Images

Replace placeholder image references with actual photos:

- Hero images: 1920×1080px
- Service page headers: 1200×600px
- Service cards: 400×300px

Optimize images:
- Use WebP format for better performance
- Compress images (use TinyPNG or similar)
- Add descriptive alt text for SEO

### 4. Update Contact Information

If phone number or address changes, search and replace in all files:

```
Current Phone: +995511252470
Current Address: 63 Beri Gabriel Salosi Avenue, Tbilisi 0162
```

### 5. Add Google Analytics

Uncomment and configure Google Analytics in each HTML file (at bottom before `</body>`):

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

## 🔧 Technical Details

### SEO Optimization

Every page includes:
- Unique title and meta description
- Open Graph tags for social sharing
- Schema.org structured data (VeterinaryCare type)
- Canonical URLs
- Proper heading hierarchy (H1 → H2 → H3)
- Alt text for images
- XML sitemap
- robots.txt

### Performance Features

- Lazy loading for images
- Minimal CSS (single file)
- Minimal JavaScript (vanilla, no jQuery)
- Google Fonts preconnect
- Deferred JavaScript loading
- Mobile-first responsive design

### Accessibility

- Semantic HTML5
- ARIA labels
- Skip to main content link
- Keyboard navigation support
- Focus indicators
- Color contrast ratio >4.5:1
- Screen reader compatible

## 📱 Responsive Breakpoints

- Mobile: 320px - 768px
- Tablet: 769px - 991px
- Desktop: 992px+

## 🔗 Important Links to Update

Before going live, update these in all files:

1. **Domain URLs:** Change `https://bionikavet.online` to your actual domain
2. **Social Media:** Add real Facebook and Instagram links in footer
3. **WhatsApp:** Verify WhatsApp number is correct
4. **Email:** Add email address if available

## 📊 Testing Checklist

Before launch, test:

- [ ] All links work (internal and external)
- [ ] WhatsApp button opens correctly on mobile/desktop
- [ ] Phone links work on mobile (`tel:` protocol)
- [ ] Mobile menu opens/closes smoothly
- [ ] Forms validate (if added)
- [ ] All pages load in <2 seconds
- [ ] Responsive on 320px, 375px, 768px, 1024px, 1920px
- [ ] FAQ accordions expand/collapse
- [ ] No console errors
- [ ] Google Maps displays correctly

## 🚀 Deployment

### Option 1: Simple Hosting (Netlify/Vercel)

1. Create account on Netlify or Vercel
2. Drag and drop the entire folder
3. Configure custom domain
4. Done!

### Option 2: Traditional Hosting (cPanel)

1. Connect via FTP/File Manager
2. Upload all files to `public_html/`
3. Ensure permissions are correct (644 for files, 755 for folders)
4. Test the site

### Post-Deployment

1. Submit sitemap to Google Search Console:
   - Go to search.google.com/search-console
   - Add property (your domain)
   - Submit `https://yourdomain.com/sitemap.xml`

2. Test site speed:
   - Use PageSpeed Insights
   - Use GTmetrix
   - Target: <2 second load time

3. Verify SEO:
   - Check meta tags with Meta Tags Debugger
   - Test mobile-friendliness
   - Verify Schema markup

## 🔒 Security Recommendations

- Use HTTPS (SSL certificate - free with Let's Encrypt)
- Keep backups of all files
- Update sitemap.xml when adding new pages
- Monitor for broken links monthly

## 📈 SEO Maintenance

**Monthly tasks:**
- Update sitemap last modified dates
- Check for broken links
- Monitor Google Search Console for errors
- Add new content/blog posts (future feature)

**Quarterly tasks:**
- Review and update meta descriptions
- Check competitor SEO
- Update Schema markup if services change
- Refresh testimonials

## 💡 Future Enhancements

Consider adding:
- Online booking system integration
- Blog section for SEO content
- Multi-language switcher (full i18n)
- Patient portal
- Email newsletter signup
- Live chat widget
- Before/after gallery
- Video testimonials

## 🆘 Troubleshooting

**Mobile menu not working:**
- Check browser console for JavaScript errors
- Ensure main.js is loaded
- Clear browser cache

**WhatsApp button not showing:**
- Check CSS is loaded
- Verify z-index settings
- Check mobile viewport

**Styles not loading:**
- Verify path to css/styles.css is correct
- Check file permissions
- Clear browser cache

**Google Maps not showing:**
- Verify embed URL is correct
- Check iframe is not blocked
- Ensure no ad blockers

## 📞 Support

For issues or questions about this website:
- Review this README thoroughly
- Check browser console for errors
- Test on multiple browsers
- Verify all file paths are correct

## 📄 License

This website was custom-built for Bionika Veterinary Clinic.

---

**Built with ❤️ for Bionika Veterinary Clinic**
**Version 1.0 | January 2025**
