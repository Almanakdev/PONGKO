const glow = document.getElementById('cursorGlow');
window.addEventListener('pointermove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

const header = document.querySelector('.site-header');
document.getElementById('mobileToggle').addEventListener('click', () => {
  header.classList.toggle('open');
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => header.classList.remove('open'));
});

const prompts = {
  research: "Analyze this token's activity, holders, narrative strength, and short-term risk.",
  audit: "Audit this smart contract for owner permissions, exploit vectors, and gas inefficiencies.",
  trade: "Create a market brief using momentum, volume changes, liquidity, and community activity.",
  agent: "Launch a branded AI agent that answers community questions and monitors signals."
};

const bubble = document.getElementById('promptBubble');
document.querySelectorAll('[data-chat]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-chat]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    bubble.textContent = prompts[btn.dataset.chat];
  });
});

const cards = document.querySelectorAll('.solution-card, .price-card, .aivm-grid div');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting){
      entry.target.animate([
        {opacity:0, transform:'translateY(24px)'},
        {opacity:1, transform:'translateY(0)'}
      ], {duration:650, easing:'cubic-bezier(.2,.8,.2,1)', fill:'both'});
      observer.unobserve(entry.target);
    }
  });
}, {threshold:.18});
cards.forEach((card) => observer.observe(card));
