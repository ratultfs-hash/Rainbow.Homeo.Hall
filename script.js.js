// Enhanced language toggle
let currentLang = 'en';

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  document.querySelectorAll("[data-en]").forEach(el => {
    if (el.getAttribute(`data-${lang}`)) {
      el.textContent = el.getAttribute(`data-${lang}`);
    }
  });
  
  // Save preference to localStorage
  localStorage.setItem('preferredLang', lang);
}

// Load saved language preference
window.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('preferredLang') || 'en';
  setLanguage(savedLang);
});

// Enhanced animations with fallbacks
if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  gsap.from(".hero h1", { 
    y: 80, 
    opacity: 0, 
    duration: 1,
    ease: "power3.out" 
  });
}

// WhatsApp click tracking (for Facebook Ads)
document.querySelectorAll('.btn[href*="whatsapp"]').forEach(btn => {
  btn.addEventListener('click', () => {
    // Send event to Facebook Pixel
    if (typeof fbq !== 'undefined') {
      fbq('track', 'Lead');
    }
    // Send event to Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('event', 'whatsapp_click', {
        'event_category': 'engagement',
        'event_label': 'whatsapp_contact'
      });
    }
  });
});