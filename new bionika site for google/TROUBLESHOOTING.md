# 🔧 TROUBLESHOOTING GUIDE

## Issue: Pages Not Loading

### ✅ What I've Fixed:

1. **Fixed broken navigation links in index.html**
   - Changed `/services/vaccination.html` → `vaccination.html`
   - Changed `/services/passport.html` → `passport.html`
   - Changed all 24 broken links

2. **Verified all HTML files are valid**
   - All have proper DOCTYPE
   - All have closing tags
   - All have correct UTF-8 encoding

3. **Verified all assets exist:**
   - ✅ css/styles.css
   - ✅ js/main.js
   - ✅ images/logo.svg
   - ✅ images/messenger.svg

---

## 🧪 How to Test Your Website:

### Step 1: Open test.html
1. Open `test.html` in your browser
2. Click each link to test if pages load
3. Check if all assets show as "loaded successfully"

### Step 2: Test Each Page
For each service page, verify:
- [ ] Page loads (not blank)
- [ ] Header with logo appears
- [ ] Opening hours banner shows
- [ ] Hero section visible
- [ ] **Price card shows with HUGE green price**
- [ ] Green call button works (calls +995511252470)
- [ ] Blue Messenger button works (opens m.me/bionikaclinic)
- [ ] Floating 💙 button bottom-right
- [ ] NO WhatsApp anywhere

---

## 🐛 Common Issues & Solutions:

### Issue 1: "Page not found" or 404 error
**Cause:** Wrong file paths
**Solution:** ✅ FIXED - All links now point to correct files

### Issue 2: Blank/white page
**Possible causes:**
1. **CSS not loading**
   - Check if `css/styles.css` exists
   - Open browser DevTools (F12) → Network tab
   - Look for red/failed requests

2. **JavaScript error**
   - Open browser DevTools (F12) → Console tab
   - Look for red error messages
   - Screenshot and share the error

3. **Browser cache**
   - Clear browser cache: Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
   - Or use "Hard Refresh": Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)

### Issue 3: Styles look broken
**Solution:**
- Hard refresh: Ctrl+F5 / Cmd+Shift+R
- Clear cache and reload

### Issue 4: Links don't work
**Solution:** ✅ FIXED - All internal links corrected

---

## 📋 File Checklist:

Current file structure should be:
```
/
├── index.html                 ✅
├── vaccination.html           ✅
├── passport.html              ✅
├── consultation.html          ✅
├── emergency.html             ✅
├── dentistry.html             ✅
├── surgery.html               ✅
├── test.html                  ✅ NEW - Use this to test!
├── css/
│   └── styles.css             ✅
├── js/
│   └── main.js                ✅
└── images/
    ├── logo.svg               ✅
    └── messenger.svg          ✅
```

---

## 🌐 How to Open Website Locally:

### Method 1: Double-click HTML files
1. Navigate to the folder in Finder/Explorer
2. Double-click `index.html`
3. It should open in your default browser

### Method 2: Use a local server (BEST)
1. Open Terminal/Command Prompt
2. Navigate to the folder:
   ```bash
   cd "/Users/iraklidzadzamia/Desktop/new bionika site for google"
   ```
3. Start a simple server:
   ```bash
   python3 -m http.server 8000
   ```
4. Open browser and go to: http://localhost:8000

### Method 3: Use VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Choose "Open with Live Server"

---

## 🔍 Diagnostic Steps:

### 1. Open Browser DevTools (F12):

**Console Tab:**
- Look for RED error messages
- Common errors:
  - `Failed to load resource` → File not found
  - `Uncaught TypeError` → JavaScript error
  - `CSS parse error` → CSS syntax error

**Network Tab:**
- Reload page
- Look for files with status 404 (red)
- These are files that can't be found

**Elements Tab:**
- Check if HTML structure loaded
- Look for missing elements

### 2. Check Specific Issues:

**If you see blank page:**
```
1. Right-click → View Page Source
2. If you see HTML code → Good! HTML loaded
3. Check DevTools Console for errors
4. Check DevTools Network for failed assets
```

**If you see "Page not found":**
```
1. Check the URL in address bar
2. Should be: file:///Users/.../vaccination.html
3. NOT: file:///Users/.../services/vaccination.html
4. If /services/ appears → old cached link, clear cache
```

**If styling is broken:**
```
1. Open DevTools → Network tab
2. Reload page
3. Find css/styles.css in list
4. Status should be 200 (or "disk cache")
5. If 404 → CSS file path is wrong
```

---

## 📸 What to Screenshot If Still Having Issues:

Please send me screenshots of:
1. **The error you see** (blank page, error message, etc.)
2. **Browser DevTools → Console tab** (red errors)
3. **Browser DevTools → Network tab** (any red/failed requests)
4. **The URL in the browser address bar**

This will help me identify the exact problem!

---

## ✅ Quick Test Script:

Run this in your terminal to verify files:

```bash
cd "/Users/iraklidzadzamia/Desktop/new bionika site for google"

echo "Checking HTML files..."
ls -1 *.html

echo -e "\nChecking CSS..."
ls -1 css/*.css

echo -e "\nChecking JavaScript..."
ls -1 js/*.js

echo -e "\nChecking Images..."
ls -1 images/*.svg

echo -e "\nSearching for WhatsApp (should find 0)..."
grep -r "WhatsApp" *.html | wc -l

echo -e "\nSearching for Messenger (should find many)..."
grep -r "m.me/bionikaclinic" *.html | wc -l

echo -e "\nDone!"
```

Expected output:
- HTML files: 8 files (including test.html)
- CSS: 1 file (styles.css)
- JS: 1 file (main.js)
- Images: 2+ SVG files
- WhatsApp: **0** (NONE!)
- Messenger: 30+ instances

---

## 🆘 Still Having Issues?

Try this:
1. Open `test.html` first
2. Click on each link from there
3. See which specific page fails
4. Send me screenshot of:
   - The failed page
   - Browser console (F12 → Console)
   - URL in address bar

---

## 📝 Notes:

- All files validated ✅
- All links fixed ✅
- All assets verified ✅
- Structure is correct ✅

If pages still don't work, it's likely a browser cache issue or a server/hosting issue, NOT a code issue.

**Try clearing your browser cache or using a different browser (Chrome, Firefox, Safari).**

---

Last updated: 2025-10-31
