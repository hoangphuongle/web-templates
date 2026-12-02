/* ==========================================================================
   LASHORA — LASH EXTENSION STUDIO INTERACTIVE LOGIC
   Mobile Menu · Lash Look Switcher · Interactive Mini Calendar · Zalo Booking
   ========================================================================== */
(function () {
  'use strict';

  // 1. Mobile Navigation Drawer
  const burger = document.getElementById('lsBurger');
  const navLinks = document.getElementById('lsNavLinks');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('is-open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('is-open'));
    });
  }

  // 2. Lash Looks Highlight Cycling
  const lookCards = Array.from(document.querySelectorAll('#lsLooksGrid .ls-look-card'));
  const lookPrev = document.getElementById('lsLookPrev');
  const lookNext = document.getElementById('lsLookNext');
  let activeLook = 0;

  function syncLookCard() {
    lookCards.forEach((card, i) => {
      card.classList.toggle('is-active', i === activeLook);
    });
  }

  if (lookPrev && lookNext && lookCards.length) {
    lookPrev.addEventListener('click', () => {
      activeLook = (activeLook - 1 + lookCards.length) % lookCards.length;
      syncLookCard();
    });
    lookNext.addEventListener('click', () => {
      activeLook = (activeLook + 1) % lookCards.length;
      syncLookCard();
    });
  }

  // 3. Interactive Mini Booking Calendar (Client Experience Section)
  const calDays = document.querySelectorAll('#lsCalDays button');
  const calDisplay = document.getElementById('lsCalDisplay');
  const clientQuote = document.getElementById('lsClientQuote');
  const QUOTES = [
    '“Hàng mi dày mềm, sắc nét mà vẫn giữ trọn nét tự nhiên cực kỳ êm mắt.”',
    '“Chuyên viên đo dáng mắt rất kỹ, nối xong mắt to tròn hẳn mà không hề bị cộm.”',
    '“Mình đi biển cả tuần mà mi vẫn giữ form cong đều, nhẹ tênh như mi thật.”'
  ];

  calDays.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      calDays.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (calDisplay && btn.dataset.day) {
        calDisplay.textContent = btn.dataset.day;
      }
      if (clientQuote) {
        clientQuote.textContent = QUOTES[idx % QUOTES.length];
      }
      showToast('Đã chọn khung ngày ' + (btn.dataset.day || '') + ' — Bấm Đặt Lịch Ngay để giữ chỗ.');
    });
  });

  // 4. Toast Helper
  const toastEl = document.getElementById('lsToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3600);
  }

  // 5. Newsletter Form
  const nlForm = document.getElementById('lsNewsletterForm');
  if (nlForm) {
    nlForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast('Đã đăng ký nhận ưu đãi 15% từ Lashora Studio!');
      nlForm.reset();
    });
  }

  // 6. Appointment Booking Modal & Zalo Redirect
  const modal = document.getElementById('lsModal');
  const modalTitle = document.getElementById('lsModalTitle');
  const modalClose = document.getElementById('lsModalClose');
  const modalForm = document.getElementById('lsModalForm');

  function openModal(titleText) {
    if (modalTitle && titleText) {
      modalTitle.textContent = titleText;
    }
    if (modal) {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  function closeModal() {
    if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach(el => {
    el.addEventListener('click', () => {
      openModal(el.getAttribute('data-open-modal'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  if (modalForm) {
    modalForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = (document.getElementById('lsModalName')?.value || '').trim();
      const phone = (document.getElementById('lsModalPhone')?.value || '').trim();
      const service = document.getElementById('lsModalService')?.value || '';
      const date = document.getElementById('lsModalDate')?.value || (calDisplay?.textContent || 'Sớm nhất có thể');
      const note = (document.getElementById('lsModalNote')?.value || '').trim();

      const msg = `Chào Lashora Studio! Mình muốn đặt lịch nối mi:\n- Khách hàng: ${name}\n- SĐT/Zalo: ${phone}\n- Dịch vụ: ${service}\n- Ngày dự kiến: ${date}${note ? '\n- Ghi chú: ' + note : ''}`;
      showToast('Đã ghi nhận lịch hẹn! Đang chuyển sang Zalo xác nhận...');
      closeModal();
      modalForm.reset();
      setTimeout(() => {
        window.open('https://zalo.me/0974100372?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      }, 600);
    });
  }
})();
