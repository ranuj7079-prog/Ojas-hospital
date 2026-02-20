# 🎨 QUICK CUSTOMIZATION GUIDE

A fast reference for common customization tasks on the Ojas Hospital website.

---

## 🔴 REPLACE HOSPITAL INFORMATION

### Step 1: Update Contact Details

**File:** All HTML files (index.html, services.html, doctors.html, appointment.html, contact.html)

Find and Replace:
```
OLD: +91-9876-543-210
NEW: Your actual phone number

OLD: info@ojashospital.com
NEW: Your actual email

OLD: appointments@ojashospital.com
NEW: Your actual appointments email

OLD: emergency@ojashospital.com
NEW: Your actual emergency email
```

**Easy Way:**
1. Use Ctrl+H (Find & Replace) in VS Code
2. Search for "+91-9876-543-210"
3. Replace with your phone: "+91-XXXXXXXXXX"
4. Click "Replace All"

### Step 2: Update Hospital Address

Search for:
```html
Plot No. 2746, Hospital, Dal Bazaar, Lashkar
Near Shree Diagnostic Centre
Geeta Colony, Gwalior-474009
```

Replace with your hospital address:
```html
Your Plot/Building, Your Street
Near/Opposite Your Landmark
Your Colony/Area, City-Postal Code
```

### Step 3: Update Google Map

In `contact.html`, find and replace the iframe:
```html
<!-- OLD -->
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3..."></iframe>

<!-- NEW: Get from Google Maps -->
```

**How to get your embed code:**
1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your hospital
3. Click Share (top right) → Embed a map
4. Copy the entire iframe code
5. Replace in contact.html

---

## 👨‍⚕️ UPDATE DOCTOR INFORMATION

### Adding/Editing Doctors

**File:** `doctors.html`

Find the doctor card:
```html
<div class="card doctor-profile">
  <h3 style="color: var(--text-dark); margin-bottom: 0;">Dr. Name</h3>
  <div class="doctor-title">Specialization</div>
  <div class="doctor-quals">MBBS, MD (Specialty)</div>
  <p style="margin-top: 1rem; font-size: 0.95rem;">Bio/Experience</p>
</div>
```

**Edit:**
- `Dr. Name` → Your doctor's name
- `Specialization` → Their specialty
- `MBBS, MD (Specialty)` → Their qualifications
- Bio → Years of experience and expertise

**Example:**
```html
<div class="card doctor-profile">
  <h3 style="color: var(--text-dark); margin-bottom: 0;">Dr. Rajesh Verma</h3>
  <div class="doctor-title">Orthopedic Surgeon</div>
  <div class="doctor-quals">MBBS, MS (Ortho), FACS, MCh</div>
  <p style="margin-top: 1rem; font-size: 0.95rem;">15+ years experience in joint replacement surgery and sports medicine</p>
  <a href="appointment.html?dept=orthopedics&doc=Rajesh" class="btn btn-primary">Book Consultation</a>
</div>
```

### Remove Placeholder Text

Find and delete:
```html
<!-- Update Note -->
<section class="section section--light-bg">
  <div class="container">
    <div class="card">
      <h3 style="color: var(--primary-color);">ℹ️ Doctor Information</h3>
      <p>The doctor profiles listed above are representative...</p>
    </div>
  </div>
</section>
```

---

## 🎨 CHANGE COLORS

### Primary Brand Color

**File:** `css/style.css`

Find (line ~30):
```css
:root {
  --primary-color: #0066cc;      /* Main Blue */
  --primary-dark: #0052a3;       /* Dark Blue (hover) */
  --secondary-color: #00b4d8;    /* Light Blue */
  --danger-color: #d32f2f;       /* Red Emergency */
  --success-color: #388e3c;      /* Green Success */
}
```

**Change to your colors:**
```css
:root {
  --primary-color: #1e88e5;      /* Your Blue */
  --primary-dark: #1565c0;       /* Darker version */
  --secondary-color: #00acc1;    /* Your Accent */
  --danger-color: #e53935;       /* Your Red */
  --success-color: #43a047;      /* Your Green */
}
```

**Color Resources:**
- [Color Picker](https://htmlcolorcodes.com/)
- [Color Palette Generator](https://coolors.co/)
- Medical Color Palettes: Blues & Greens recommended

---

## 🏥 ADD/EDIT SERVICES

### File: `services.html`

Each service is a card. To edit:
```html
<div class="card">
  <h3>🏥 Service Name</h3>
  <p>Description of the service</p>
  <strong>Services Include:</strong>
  <ul style="margin-top: 0.5rem;">
    <li>Service 1</li>
    <li>Service 2</li>
  </ul>
  <div style="margin-top: 1rem;">
    <a href="appointment.html?dept=service-id" class="btn btn-primary">Book Appointment</a>
  </div>
</div>
```

### To Add New Service
Copy an existing card and paste after it, then modify:
- Service emoji (🏥)
- Service name
- Description
- Services included
- Department ID in the link

---

## 📱 UPDATE OPERATING HOURS

### Files: Multiple (footer appears on all pages)

Find in footer:
```html
<h3>Operating Hours</h3>
<p><strong>Emergency Department:</strong> 24/7 Open</p>
<p><strong>Outpatient Clinic:</strong> 8:00 AM - 8:00 PM (Daily)</p>
<p><strong>Appointment Booking:</strong> 10:00 AM - 6:00 PM (Mon-Sat)</p>
```

Update times to your actual hours.

---

## 🔗 ADD SOCIAL MEDIA LINKS

### File: `index.html` (or add to footer)

After the email section, add:
```html
<!-- Social Media -->
<div class="contact-item">
  <div class="contact-icon">📱</div>
  <div class="contact-details">
    <h3>Follow Us</h3>
    <p>
      <a href="https://facebook.com/ojashospital" target="_blank">Facebook</a> |
      <a href="https://instagram.com/ojashospital" target="_blank">Instagram</a> |
      <a href="https://twitter.com/ojashospital" target="_blank">Twitter</a>
    </p>
  </div>
</div>
```

---

## 📧 SETUP EMAIL FORM BACKEND

### Option 1: Netlify Forms (Easiest)

1. Deploy site to Netlify first
2. In HTML, add `netlify` attribute:
```html
<form name="appointments" netlify>
  <!-- form fields -->
</form>
```
3. Submit a test form
4. Check Netlify dashboard → Forms
5. You'll see all submissions

### Option 2: Formspree (Free)

1. Go to [formspree.io](https://formspree.io)
2. Create account
3. Add your email
4. Get form action URL
5. Update form in appointment.html:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option 3: Firebase Functions (Advanced)

Set up serverless function to handle submissions. Requires Node.js knowledge.

---

## 📸 ADD HOSPITAL IMAGES

### Create Images Folder
```bash
mkdir images
```

### Add Images
Place your photos in the images folder:
- Logo: `images/logo.png`
- Hospital photos: `images/hospital-1.jpg`
- Doctor photos: `images/doctor-name.jpg`
- Departments: `images/emergency.jpg`

### Update HTML to Use Images

In `index.html`:
```html
<!-- Before -->
<div class="hero-content">
  <h1>Ojas Multispeciality Hospital</h1>

<!-- After -->
<div class="hero-content">
  <img src="images/logo.png" alt="Ojas Hospital Logo" height="80">
  <h1>Ojas Multispeciality Hospital</h1>
```

### Add CSS for Images
```css
.hero-content img {
  max-width: 100%;
  height: auto;
  margin-bottom: 1rem;
}
```

---

## 🎯 ADD TESTIMONIALS

### File: `index.html` (after "Why Choose Us" section)

```html
<section class="section section--light-bg">
  <div class="container">
    <h2 class="text-center">Patient Testimonials</h2>
    <div class="card-grid">
      <div class="card">
        <p style="font-style: italic;">"Excellent service and very caring staff. Highly recommend!"</p>
        <strong>- Patient Name</strong>
        <div style="color: gold;">⭐⭐⭐⭐⭐</div>
      </div>
      <div class="card">
        <p style="font-style: italic;">"Emergency care was quick and efficient."</p>
        <strong>- Another Patient</strong>
        <div style="color: gold;">⭐⭐⭐⭐⭐</div>
      </div>
    </div>
  </div>
</section>
```

**Note:** Only add real testimonials from actual patients. No fake reviews.

---

## 💬 ADD FAQ SECTION

### File: Any page (e.g., home page)

```html
<section class="section">
  <div class="container">
    <h2 class="text-center">Frequently Asked Questions</h2>
    <div style="max-width: 800px; margin: 2rem auto;">
      
      <div class="card">
        <h3>What are your emergency response times?</h3>
        <p>Our emergency team responds immediately...</p>
      </div>

      <div class="card">
        <h3>Do you accept insurance?</h3>
        <p>Yes, we accept most major insurance plans...</p>
      </div>
      
    </div>
  </div>
</section>
```

---

## 🔐 CHANGE LOGO/BRANDING

### Option 1: Replace Logo Text

In header `<div class="logo">`:
```html
<!-- Before -->
<a href="/">Ojas Hospital</a>

<!-- After -->
<a href="/">
  <img src="images/logo.png" alt="Logo" height="50">
</a>
```

### Option 2: Change Site Name Only

Replace "Ojas Hospital" everywhere, but keep this pattern:
```html
<div class="logo">
  <a href="/"><strong>Your Hospital Name</strong></a>
</div>
```

---

## 📋 ADD MORE PAGES

### Create New Page Template

Create file: `new-page.html`

Copy structure from any existing page:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Page description for SEO">
  <title>Page Title | Ojas Hospital</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <!-- Include header from any page -->
  <header>...</header>

  <main>
    <!-- Add your content -->
  </main>

  <!-- Include footer from any page -->
  <footer>...</footer>

  <script src="js/form-validation.js"></script>
</body>
</html>
```

### Add Link to Navigation

In header of all pages:
```html
<nav>
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="services.html">Services</a></li>
    <li><a href="new-page.html">New Page</a></li>
    <!-- ... -->
  </ul>
</nav>
```

---

## ⚡ PERFORMANCE OPTIMIZATION

### Compress Images
1. Go to [TinyPNG](https://tinypng.com/)
2. Upload images
3. Download compressed versions
4. Use in your website

### Minify CSS (Optional)
1. Go to [CSS Minifier](https://www.minifier.org/)
2. Paste CSS from `style.css`
3. Copy minified version
4. Replace in file

### Test Performance
- [Google PageSpeed](https://pagespeed.web.dev/) → Target 90+
- [GTmetrix](https://gtmetrix.com/) → Monitor regularly

---

## 🆘 COMMON ISSUES & FIXES

### Images Not Loading
```html
<!-- Check path is correct -->
OLD: <img src="images/photo.jpg">     ✓ If same directory
NEW: <img src="/images/photo.jpg">    ✓ Absolute path
```

### Forms Not Submitting
- Check form ID matches JavaScript
- Verify backend service is active
- Check browser console (F12) for errors

### Links Not Working
- Verify file exists
- Check spelled correctly (case-sensitive)
- Use relative paths: `./services.html`

### Styling Issues
- Clear browser cache (Ctrl+Shift+Del)
- Check CSS file is loaded
- Verify CSS selectors are correct

---

## 📞 NEED HELP?

1. Check README.md for full documentation
2. Use browser DevTools (F12) to inspect
3. Test in multiple browsers
4. Check console for error messages
5. Refer to specific page structure

---

**Last Updated:** February 2024
**Version:** 1.0
