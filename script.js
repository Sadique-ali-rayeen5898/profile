document.addEventListener('DOMContentLoaded', () => {

  // ----- Footer year -----
  document.getElementById('year').textContent = new Date().getFullYear();

  // ----- Terminal boot / typing effect -----
  const typedEl = document.getElementById('typedText');
  const bootMessage = 'initializing profile: sadique_ali.dev';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typedEl) {
    if (prefersReducedMotion) {
      typedEl.textContent = bootMessage;
    } else {
      let i = 0;
      const type = () => {
        if (i <= bootMessage.length) {
          typedEl.textContent = bootMessage.slice(0, i);
          i++;
          setTimeout(type, 32);
        }
      };
      type();
    }
  }

  // ----- Animate stat bars when they scroll into view -----
  const stats = document.querySelectorAll('.stat');
  stats.forEach(stat => {
    const level = stat.getAttribute('data-level') || '0';
    stat.style.setProperty('--target', level + '%');
  });

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  stats.forEach(stat => statObserver.observe(stat));

  // ----- Copy to clipboard buttons -----
  const toast = document.getElementById('toast');
  let toastTimer;

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  };

  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch (err) {
        showToast('Could not copy — copy manually instead');
      }
    });
  });

  // ----- Active nav link on scroll -----
  const navLinks = document.querySelectorAll('.statusbar__nav a');
  const sections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = '#' + entry.target.id;
      const link = document.querySelector(`.statusbar__nav a[href="${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.style.color = '');
        link.style.color = 'var(--teal)';
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(section => navObserver.observe(section));
});
