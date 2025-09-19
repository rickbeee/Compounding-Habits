console.log('loaded')
// ---------- Helpers
const $  = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

// ---------- Mobile Nav
const navToggle = $('.nav-toggle');
const nav       = $('#primary-nav');
const backdrop  = $('.nav-backdrop');

function openNav(){
  nav.classList.add('open');
  document.body.classList.add('nav-open');
  navToggle?.setAttribute('aria-expanded','true');
  backdrop.hidden = false;
}
function closeNav(){
  nav.classList.remove('open');
  document.body.classList.remove('nav-open');
  navToggle?.setAttribute('aria-expanded','false');
  backdrop.hidden = true;
}

navToggle?.addEventListener('click', () => {
  nav.classList.contains('open') ? closeNav() : openNav();
});

// Close on link click
$$('#primary-nav a').forEach(a => a.addEventListener('click', closeNav));

// Close on backdrop click
backdrop?.addEventListener('click', closeNav);

// Close on Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) closeNav();
});

// ---------- Footer year
$('#year').textContent = new Date().getFullYear();

// ---------- Quotes (fallback list)
const QUOTES = [
  {q:"We are what we repeatedly do. Excellence is not an act, but a habit.",a:"Will Durant"},
  {q:"Tiny changes, remarkable results.",a:"James Clear"},
  {q:"Motivation gets you going, discipline keeps you growing.",a:"John C. Maxwell"},
  {q:"Do what you can, with what you have, where you are.",a:"Theodore Roosevelt"},
  {q:"The journey of a thousand miles begins with one step.",a:"Lao Tzu"},
];
const quoteText   = $('#quote-text');
const quoteAuthor = $('#quote-author');
const toast       = $('#copy-toast');

function setRandomQuote(){
  const pick = QUOTES[Math.floor(Math.random()*QUOTES.length)];
  quoteText.textContent   = `“${pick.q}”`;
  quoteAuthor.textContent = `— ${pick.a}`;
}
setRandomQuote();

$('#new-quote').addEventListener('click', setRandomQuote);

$('#copy-quote').addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText(`${quoteText.textContent} ${quoteAuthor.textContent}`);
    toast.textContent = 'Copied!';
  } catch {
    toast.textContent = 'Copy failed';
  }
  setTimeout(()=> toast.textContent = '', 1200);
});

// ---------- Habit Tracker + Streak (local per session; simple demo)
let streak = 0;
const habitForm = $('#habit-form');

habitForm.addEventListener('change', () => {
  const allChecked = [...habitForm.elements].every(el => el.type !== 'checkbox' || el.checked);
  if (allChecked){
    streak++;
    $('#streak-count').textContent = String(streak);
  }
});

$('#reset-habits').addEventListener('click', () => {
  [...habitForm.elements].forEach(el => { if (el.type === 'checkbox') el.checked = false; });
});

// ---------- 2-minute Timer
let timer = null;
let remaining = 120;
const display = $('#timer-display');

function renderTime(){
  const m = String(Math.floor(remaining/60)).padStart(2,'0');
  const s = String(remaining%60).padStart(2,'0');
  display.textContent = `${m}:${s}`;
}
renderTime();

$('#timer-start').addEventListener('click', () => {
  if (timer) return;
  timer = setInterval(() => {
    remaining--;
    renderTime();
    if (remaining <= 0){
      clearInterval(timer);
      timer = null;
      remaining = 0;
      renderTime();
    }
  }, 1000);
});

$('#timer-pause').addEventListener('click', () => {
  clearInterval(timer);
  timer = null;
});

$('#timer-reset').addEventListener('click', () => {
  clearInterval(timer);
  timer = null;
  remaining = 120;
  renderTime();
});

// ---------- Newsletter (demo)
$('#newsletter-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = $('#email').value.trim();
  const status = $('#newsletter-status');
  if (!email){ status.textContent = 'Please enter an email.'; return; }
  await new Promise(r => setTimeout(r, 500));
  status.textContent = 'Thanks! Please check your inbox to confirm.';
});
// ---------- Meditation Accordion
const accordion = document.getElementById('meditation-accordion');
if (accordion) {
  accordion.addEventListener('click', (e) => {
    const btn = e.target.closest('.meditation-toggle');
    if (!btn) return;

    const panelId = btn.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);

    const expanded = btn.getAttribute('aria-expanded') === 'true';

    // (Optional) Close any other open item (single-open behavior)
    accordion.querySelectorAll('.meditation-toggle[aria-expanded="true"]').forEach(otherBtn => {
      if (otherBtn !== btn) {
        otherBtn.setAttribute('aria-expanded', 'false');
        const otherPanel = document.getElementById(otherBtn.getAttribute('aria-controls'));
        if (otherPanel) {
          otherPanel.hidden = true;
          otherPanel.classList.remove('open');
        }
      }
    });

    // Toggle this one
    btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    panel.hidden = expanded;
    panel.classList.toggle('open', !expanded);
  });

  // Close on Esc when focused on a toggle
  accordion.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openBtn = accordion.querySelector('.meditation-toggle[aria-expanded="true"]');
      if (openBtn) {
        const openPanel = document.getElementById(openBtn.getAttribute('aria-controls'));
        openBtn.setAttribute('aria-expanded', 'false');
        openPanel.hidden = true;
        openPanel.classList.remove('open');
        openBtn.focus();
      }
    }
  });
}
// ---------- Blog Accordion
const blogAccordion = document.getElementById('blog-accordion');
if (blogAccordion) {
  blogAccordion.addEventListener('click', (e) => {
    const btn = e.target.closest('.blog-toggle');
    if (!btn) return;

    const panelId = btn.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);

    const expanded = btn.getAttribute('aria-expanded') === 'true';

    // Close other open items
    blogAccordion.querySelectorAll('.blog-toggle[aria-expanded="true"]').forEach(otherBtn => {
      if (otherBtn !== btn) {
        otherBtn.setAttribute('aria-expanded', 'false');
        const otherPanel = document.getElementById(otherBtn.getAttribute('aria-controls'));
        otherPanel.hidden = true;
      }
    });

    // Toggle this one
    btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    panel.hidden = expanded;
  });
}
// ---------- Scroll to Top Button
const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.add('show');
  } else {
    scrollBtn.classList.remove('show');
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
