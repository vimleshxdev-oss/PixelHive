// PixelHive Interactive JS

// Basic console log
console.log("🚀 PIXELHIVE God-level initialized!");

// CTA button click
function ctaClick() {
  alert("Welcome to the ultimate cyber experience! ⚡");
}

// Neon floating effect for features
const features = document.querySelectorAll('.feature');

/*features.forEach((feature, index) => {
  feature.style.transform = `rotateY(${index * 10}deg)`;
  let angle = 0;
  setInterval(() => {
    angle += 1;
    feature.style.transform = `rotateY(${angle}deg) translateY(${Math.sin(angle/10)*10}px)`;
  }, 50);
});*/

// Placeholder for future ad integration
function loadAds() {
  // Example: You can replace with AdSense or affiliate code
  console.log("Ads placeholders ready for monetization.");
}

// Call loadAds on page load
window.onload = loadAds;
