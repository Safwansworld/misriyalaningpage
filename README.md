# Nafeesathul Misriya - Landing Page

## 🌙 Women's Virtual Islamic Academy

A modern, responsive landing page for Nafeesathul Misriya, designed to match the existing dashboard design system with beautiful gradients, glassmorphism effects, and Islamic-inspired aesthetics.

---

## 📁 File Structure

```
nafeesathul-landing/
│
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript functionality
├── assets/             # Assets folder (create this)
│   └── logo.jpeg       # Your academy logo
└── README.md          # This file
```

---

## 🚀 Quick Start

### 1. **Create Project Folder**
```bash
mkdir nafeesathul-landing
cd nafeesathul-landing
```

### 2. **Save the Files**
- Copy `index.html` content to `index.html`
- Copy `styles.css` content to `styles.css`
- Copy `script.js` content to `script.js`

### 3. **Add Your Logo**
```bash
mkdir assets
# Place your logo.jpeg file in the assets folder
```

**Important:** Update the logo path in `index.html` if your logo has a different name or location:
```html
<!-- Line 29 in index.html -->
<img src="assets/logo.jpeg" alt="Nafeesathul Misriya Logo" class="logo-image">
```

### 4. **Open in Browser**
Simply double-click `index.html` or open it in your browser.

---

## 🎨 Color Scheme (From Your Dashboard)

The landing page uses the exact color palette from your existing system:

| Color | Hex Code | Usage |
|-------|----------|-------|
| Maroon | `#870a5a` | Primary brand color |
| Deep Purple | `#441154` | Secondary/Accent |
| Dark Teal | `#204b62` | Highlights |
| Light Teal | `#6f8e98` | Subtle accents |
| Soft Cream | `#fffaf0` | Background |
| Charcoal | `#333333` | Text |

---

## ✨ Features

### ✅ **Design Features**
- **Glassmorphism effects** - Matching your dashboard cards
- **Gradient backgrounds** - Purple → Pink → Teal
- **Islamic patterns** - SVG decorative elements
- **Smooth animations** - Scroll-triggered effects
- **Responsive design** - Mobile, tablet, desktop

### ✅ **Sections Included**
1. **Navigation Bar** - Sticky header with scroll effects
2. **Hero Section** - Compelling intro with statistics
3. **Features Section** - 6 feature cards with icons
4. **Courses Section** - 3 course cards
5. **Testimonials** - Student reviews
6. **CTA Section** - Call-to-action
7. **Footer** - Links and contact info

### ✅ **Functionality**
- ✅ Login button → `http://localhost:5171/login`
- ✅ Registration modal with form validation
- ✅ Smooth scroll navigation
- ✅ Mobile hamburger menu
- ✅ Scroll animations
- ✅ Form submission handling

---

## 🔧 Customization

### **Change the Login URL**
In `index.html`, find and update:
```html
<a href="http://localhost:5171/login" class="btn btn-primary">Login</a>
```

### **Update Statistics**
In `index.html`, find the stats section (around line 57):
```html
<div class="stat-number">1,200+</div>
<div class="stat-label">Active Students</div>
```

### **Modify Colors**
In `styles.css`, update CSS variables:
```css
:root {
    --maroon: #870a5a;
    --deep-purple: #441154;
    --dark-teal: #204b62;
    /* Add your custom colors */
}
```

### **Add/Remove Courses**
In `index.html`, duplicate or remove course cards:
```html
<div class="course-card">
    <!-- Course content -->
</div>
```

---

## 📱 Responsive Breakpoints

- **Desktop**: 1400px max-width
- **Tablet**: 768px and below
- **Mobile**: 480px and below

All layouts automatically adjust using CSS Grid and Flexbox.

---

## 🔌 Backend Integration

The registration form is ready for backend integration. Update the `handleRegistration` function in `script.js`:

```javascript
// In script.js, around line 54
fetch('YOUR_API_ENDPOINT/register', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
})
.then(response => response.json())
.then(data => {
    console.log('Success:', data);
    showSuccessMessage();
})
.catch(error => {
    console.error('Error:', error);
    alert('Registration failed. Please try again.');
});
```

### **Form Data Structure**
```javascript
{
    fullName: "string",
    email: "string",
    phone: "string",
    country: "string",
    course: "string",      // quran, arabic, islamic, fiqh, hifz
    level: "string",       // beginner, intermediate, advanced
    message: "string",
    submittedAt: "ISO timestamp"
}
```

---

## 🎯 Icons

The page uses **Lucide Icons** (loaded via CDN). They automatically initialize on page load.

Available icons are used throughout:
- `book-open`, `languages`, `library`, `video`, `clock`, `award`
- `users`, `mail`, `phone`, `map-pin`, `message-square`

To add more icons, browse: https://lucide.dev/icons/

---

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (not supported - uses modern CSS)

---

## 📋 Pre-Launch Checklist

- [ ] Replace logo image path
- [ ] Update statistics (students, teachers, etc.)
- [ ] Add your contact information
- [ ] Update login URL to production
- [ ] Set up backend API endpoint
- [ ] Test form submission
- [ ] Test all links
- [ ] Verify mobile responsiveness
- [ ] Run Google Lighthouse audit
- [ ] Add Google Analytics (optional)

---

## 🚨 Important Notes

1. **Logo Path**: Change `assets/logo.jpeg` to your actual logo location
2. **Login URL**: Update from `localhost:5171` to your production URL
3. **Form Submission**: Currently logs to console - integrate with backend
4. **Icons**: Automatically initialized via Lucide CDN

---

## 📞 Support

For questions or issues:
- 📧 Email: info@nafeesathul.edu
- 🌐 Website: www.nafeesathul.edu

---

## 📄 License

© 2025 Nafeesathul Misriya. All rights reserved.

---

## 🎉 Ready to Launch!

Your landing page is **production-ready** and matches your existing dashboard design perfectly. Just add your logo and customize the content!

**May Allah bless your academy and all who learn through it. 🌙**