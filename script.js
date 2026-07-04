// terminal-style hero typing effect
const typeLine = document.getElementById('typeLine');
const fullText = "Hi, I'm Saniya.";
let i = 0;

function typeChar() {
  if (i < fullText.length) {
    typeLine.textContent += fullText.charAt(i);
    i++;
    setTimeout(typeChar, 55);
  }
}
typeChar();

// fake "uptime" counter — playful nod to the systems she builds
const startTime = Date.now();
const uptimeEl = document.getElementById('uptime');

function updateUptime() {
  const diff = Date.now() - startTime;
  const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
  const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  uptimeEl.textContent = `${h}:${m}:${s}`;
}
setInterval(updateUptime, 1000);
updateUptime();

// last deployed date in footer
const lastDeploy = document.getElementById('lastDeploy');
if (lastDeploy) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  lastDeploy.textContent = new Date().toLocaleDateString('en-US', options);
}

// reveal sections on scroll
const sections = document.querySelectorAll('.section, .footer');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});