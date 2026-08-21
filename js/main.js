/* ============================================
   VERITAS — Shared JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ---- FAQ Accordion ----
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const answer = q.nextElementSibling;
      const toggle = q.querySelector('.faq-toggle');
      const isOpen = answer.classList.contains('open');
      // close all
      document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
      document.querySelectorAll('.faq-toggle').forEach(t => { t.classList.remove('open'); t.textContent = '+'; });
      // open clicked
      if (!isOpen) {
        answer.classList.add('open');
        toggle.classList.add('open');
        toggle.textContent = '−';
      }
    });
  });

  // ---- Resource Filter Tabs ----
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.resource-card');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ---- Stratum Expand/Collapse ----
  document.querySelectorAll('.stratum-card').forEach(card => {
    card.addEventListener('click', () => {
      const detail = card.nextElementSibling;
      if (detail && detail.classList.contains('stratum-detail')) {
        detail.classList.toggle('open');
      }
    });
  });

  // ---- Sign In Modal ----
  const signinBtn = document.getElementById('signin-btn');
  const modal = document.getElementById('signin-modal');
  if (signinBtn && modal) {
    signinBtn.addEventListener('click', () => modal.classList.add('open'));
    modal.addEventListener('click', e => {
      if (e.target === modal || e.target.classList.contains('modal-close')) {
        modal.classList.remove('open');
      }
    });
  }

  // ---- Builder: Block Inserter ----
  const inserterBtns = document.querySelectorAll('.inserter-btn');
  const canvas = document.getElementById('builder-canvas');
  if (inserterBtns.length && canvas) {
    inserterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.block;
        const placeholder = canvas.querySelector('.builder-canvas-text');
        if (placeholder) placeholder.remove();
        const block = document.createElement('div');
        block.className = 'builder-canvas-block';
        let content = '';
        switch(type) {
          case 'hero':
            content = '<h2>Hero Section</h2><p>Your headline goes here. Craft a message that captures attention.</p>';
            break;
          case 'heading':
            content = '<h2>New Heading</h2>';
            break;
          case 'paragraph':
            content = '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.</p>';
            break;
          case 'image':
            content = '<div style="aspect-ratio:16/9;background:rgba(255,255,255,0.05);border-radius:10px;display:flex;align-items:center;justify-content:center;color:#6b6b6b;font-size:0.9rem;">Image Placeholder</div>';
            break;
          case 'cta':
            content = '<div style="text-align:center;"><h2>Ready to Act?</h2><button class="btn btn-primary" style="margin-top:1rem;">Get Started</button></div>';
            break;
          case 'divider':
            content = '<hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:1rem 0;">';
            break;
        }
        block.innerHTML = content + '<div class="block-delete" onclick="this.parentElement.remove();">×</div>';
        canvas.appendChild(block);
      });
    });
  }

  // ---- Contact Form ----
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        contactForm.reset();
        setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 2500);
      }, 1200);
    });
  }
});
