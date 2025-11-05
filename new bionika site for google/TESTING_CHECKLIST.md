# 📱 MOBILE TESTING CHECKLIST

## Before Deploying - Test Everything!

---

## ✅ CRITICAL TESTS (MUST PASS)

### 1. WhatsApp Removal
- [ ] Search entire site for "WhatsApp" - should find ZERO results
- [ ] Search for "wa.me" - should find ZERO results
- [ ] No WhatsApp icons visible anywhere
- [ ] No green WhatsApp buttons anywhere

### 2. Messenger Integration
- [ ] Messenger button in header (all pages) - blue circle with icon
- [ ] Floating Messenger button bottom-right (all pages) - 💙
- [ ] All "Message" buttons point to https://m.me/bionikaclinic
- [ ] Messenger buttons are blue (#0084FF)
- [ ] Clicking Messenger opens in new tab

### 3. Text Readability
- [ ] All body text is 17px or larger
- [ ] All headlines are clearly visible
- [ ] No need to zoom to read anything
- [ ] High contrast on hero sections (white text on dark overlay)
- [ ] Line height comfortable (1.7-1.8 for body text)

### 4. Button Sizes
- [ ] All call buttons are 54px tall
- [ ] All Messenger buttons are 54px tall
- [ ] Buttons are easy to tap with thumb
- [ ] 16px spacing between stacked buttons
- [ ] Buttons span full width on mobile

### 5. Price Cards
- [ ] Price card appears immediately after hero on each service page
- [ ] Price is HUGE (48px) and green
- [ ] Two buttons: Call (green) and Messenger (blue)
- [ ] Card is centered and prominent
- [ ] Easy to see without scrolling

### 6. Page Structure
- [ ] Opening hours banner visible on all service pages
- [ ] Hero section has dark overlay for text contrast
- [ ] Content sections have proper spacing (48px between)
- [ ] Contact footer appears at bottom of all service pages

---

## 🔍 PAGE-BY-PAGE CHECKLIST

### [vaccination.html](vaccination.html)
- [ ] Opening hours banner: ⏰ Daily: 11:00 - 20:00
- [ ] Price card shows: ₾55-60
- [ ] Details: Dog ₾55, Cat ₾60, Rabies ₾30
- [ ] Call button works: tel:+995511252470
- [ ] Messenger button opens m.me/bionikaclinic
- [ ] Contact footer at bottom
- [ ] Floating Messenger button visible

### [passport.html](passport.html)
- [ ] Opening hours banner visible
- [ ] Price card shows: ₾50
- [ ] Details: Microchip ₾50, Passport ₾25, Certificate ₾100
- [ ] Call button works
- [ ] Messenger button works
- [ ] Contact footer at bottom
- [ ] Floating Messenger button visible

### [consultation.html](consultation.html)
- [ ] Opening hours banner visible
- [ ] Price card shows: ₾50
- [ ] Details explain consultation includes exam
- [ ] Call button works
- [ ] Messenger button works
- [ ] Contact footer at bottom
- [ ] Floating Messenger button visible

### [emergency.html](emergency.html)
- [ ] Opening hours banner visible
- [ ] Price card shows: ₾100+
- [ ] Emergency details clear
- [ ] Call button works
- [ ] Messenger button works
- [ ] Contact footer at bottom
- [ ] Floating Messenger button visible

### [dentistry.html](dentistry.html)
- [ ] Opening hours banner visible
- [ ] Price card shows: ₾250
- [ ] Dental services explained
- [ ] Call button works
- [ ] Messenger button works
- [ ] Contact footer at bottom
- [ ] Floating Messenger button visible

### [surgery.html](surgery.html)
- [ ] Opening hours banner visible
- [ ] Price card shows: ₾180
- [ ] Surgery services explained
- [ ] Call button works
- [ ] Messenger button works
- [ ] Contact footer at bottom
- [ ] Floating Messenger button visible

### [index.html](index.html)
- [ ] Messenger button in header (messenger.svg icon)
- [ ] No WhatsApp anywhere
- [ ] All service cards link correctly
- [ ] Floating Messenger button visible
- [ ] All CTA buttons work

---

## 📱 DEVICE TESTING

### iPhone Testing
- [ ] Open Safari on iPhone
- [ ] Text readable without zoom
- [ ] Buttons easy to tap
- [ ] Messenger button works
- [ ] Floating button animates (pulse)
- [ ] Price cards prominent
- [ ] No horizontal scroll

### Android Testing
- [ ] Open Chrome on Android
- [ ] Text readable without zoom
- [ ] Buttons easy to tap
- [ ] Messenger button works
- [ ] Floating button animates
- [ ] Price cards prominent
- [ ] No horizontal scroll

### Tablet Testing
- [ ] Price cards centered and max 560px wide
- [ ] Buttons don't stretch too wide
- [ ] Layout looks good
- [ ] All functions work

---

## 🎨 VISUAL CONSISTENCY

### Colors
- [ ] Call buttons are green: #059669
- [ ] Messenger buttons are blue: #0084FF
- [ ] Prices are green: #059669
- [ ] Text is dark: #2d3748
- [ ] Secondary text is grey: #64748b
- [ ] Backgrounds are light: #f8fafc or white

### Spacing
- [ ] Container padding: 20px on mobile
- [ ] Sections have 48px spacing
- [ ] Elements have 24px spacing
- [ ] No cramped layouts
- [ ] Comfortable whitespace

### Typography
- [ ] H1: 32px, bold
- [ ] H2: 26px, semi-bold
- [ ] H3: 22px
- [ ] Body: 17-18px
- [ ] Buttons: 18px, bold

---

## ⚡ PERFORMANCE

### Loading Speed
- [ ] Pages load in under 3 seconds
- [ ] Images load quickly
- [ ] No layout shift on load
- [ ] Smooth scrolling

### Interactions
- [ ] Button hover states work
- [ ] Active states (press) work
- [ ] Links change color on hover
- [ ] Floating button pulses smoothly
- [ ] No janky animations

---

## 🔗 LINKS & FUNCTIONALITY

### Phone Links
- [ ] All "Call" buttons dial: +995511252470
- [ ] Phone numbers are clickable
- [ ] Clicking opens phone app

### Messenger Links
- [ ] All Messenger buttons open: https://m.me/bionikaclinic
- [ ] Links open in new tab
- [ ] No broken links

### Navigation
- [ ] All internal links work
- [ ] Header navigation works
- [ ] Mobile menu opens/closes
- [ ] "Get Directions" link works

---

## 🚨 CRITICAL ISSUES TO FIX IF FOUND

### Immediate Fixes Required:
1. **Any WhatsApp found** → Remove immediately
2. **Text smaller than 16px** → Increase to 17px
3. **Buttons smaller than 54px** → Increase height
4. **Price not prominent** → Make price 48px, green, bold
5. **Low contrast text** → Add dark overlay or change colors
6. **Missing Messenger button** → Add blue button

---

## ✅ FINAL APPROVAL CHECKLIST

Before going live:
- [ ] All pages tested on iPhone
- [ ] All pages tested on Android
- [ ] NO WhatsApp anywhere
- [ ] All Messenger buttons work
- [ ] All phone buttons work
- [ ] Text is readable (17px+)
- [ ] Buttons are tappable (54px+)
- [ ] Price cards are prominent
- [ ] Contact info on every page
- [ ] Floating button on every page
- [ ] Colors are consistent
- [ ] Spacing is comfortable
- [ ] No horizontal scroll
- [ ] Fast loading (< 3s)

---

## 📊 MOBILE METRICS TO ACHIEVE

### Google Lighthouse Scores (Mobile):
- [ ] Performance: 90+
- [ ] Accessibility: 95+
- [ ] Best Practices: 95+
- [ ] SEO: 100

### User Experience:
- [ ] Thumb-friendly (all buttons easily tappable)
- [ ] No pinch-zoom needed to read
- [ ] Clear call-to-action on every page
- [ ] Fast and responsive

---

## 🎯 SUCCESS CRITERIA

### This project is successful when:
1. ✅ ZERO WhatsApp references exist
2. ✅ All communication through Messenger
3. ✅ All text readable without zoom
4. ✅ All buttons easily tappable
5. ✅ Price cards prominently displayed
6. ✅ Consistent design across all pages
7. ✅ Fast loading on mobile
8. ✅ High accessibility scores

---

## 📝 TESTING NOTES

### Issues Found:
- Write any issues here during testing

### Fixed:
- Track fixes here

---

**Test Date:** _____________
**Tested By:** _____________
**Device Used:** _____________
**Result:** Pass / Fail / Needs Work

---

**Generated:** 2025-10-31
**Project:** Bionika Veterinary Clinic
**Status:** Ready for Testing
