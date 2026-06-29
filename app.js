(function () {
  // Guard GSAP usage
  function animate() {
    if (!window.gsap) return;
    gsap.from('.tile', {
      opacity: 0,
      y: 24,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.out'
    });
  }

  if (document.readyState === 'complete') {
    animate();
  } else {
    window.addEventListener('load', animate);
  }
})();

// Optional GSAP CDN (non‑blocking)
var s = document.createElement('script');
s.src = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js';
s.async = true;
document.head.appendChild(s);
