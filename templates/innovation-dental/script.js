/* ==========================================================================
   INNOVATION DENTAL CLINIC — INTERACTIVE LOGIC
   Filter Tabs · Doctor Highlights · Patient Stories Slider · Zalo Booking
   ========================================================================== */
(function () {
  'use strict';

  // 1. Mobile Navigation Drawer
  const burger = document.getElementById('idBurger');
  const navLinks = document.getElementById('idNavLinks');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('is-open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('is-open'));
    });
  }

  // 2. Treatments Category Filter Tabs
  const filterBtns = document.querySelectorAll('#idFilterTabs .id-ftab');
  const treatCards = document.querySelectorAll('#idTreatGrid .id-treat-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.dataset.filter || 'all';
      treatCards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 3. Dental Specialists Highlight Cycling
  const docCards = Array.from(document.querySelectorAll('#idDoctorsGrid .id-doc-card'));
  const docPrev = document.getElementById('idDocPrev');
  const docNext = document.getElementById('idDocNext');
  let activeDoc = 0;

  function syncDoctorHighlight() {
    docCards.forEach((card, i) => {
      card.classList.toggle('is-highlighted', i === activeDoc);
    });
  }

  if (docPrev && docNext && docCards.length) {
    docPrev.addEventListener('click', () => {
      activeDoc = (activeDoc - 1 + docCards.length) % docCards.length;
      syncDoctorHighlight();
    });
    docNext.addEventListener('click', () => {
      activeDoc = (activeDoc + 1) % docCards.length;
      syncDoctorHighlight();
    });
  }

  // 4. Patient Stories Testimonial Slider
  const STORIES = [
    {
      quote: '“ĐỘI NGŨ TẠI INNOVATION DENTAL ĐÃ MANG ĐẾN TRẢI NGHIỆM <span class="id-blue">ÊM ÁI, CHUYÊN NGHIỆP VÀ THAY ĐỔI HOÀN TOÀN NỤ CƯỜI CỦA TÔI.</span>”',
      name: 'Chị Minh Anh',
      role: 'Khách Hàng Đã Xác Thực · Niềng Răng Trong Suốt',
      avatar: 'img/patient-smile.jpg',
      photo: 'img/patient-smile.jpg'
    },
    {
      quote: '“QUY TRÌNH CẤY GHÉP IMPLANT 3D KHÔNG HỀ ĐAU NHƯ TÔI LO LẮNG — <span class="id-blue">BÁC SĨ TẬN TÂM, NHẸ NHÀNG VÀ ĂN NHAI CHẮC CHẮN NHƯ RĂNG THẬT.</span>”',
      name: 'Anh Hoàng Nam',
      role: 'Khách Hàng Đã Xác Thực · Cấy Ghép Implant 3D',
      avatar: 'img/doctor-1.jpg',
      photo: 'img/xray-tech.jpg'
    },
    {
      quote: '“CHỈ SAU 45 PHÚT TẨY TRẮNG LASER, HÀM RĂNG BẬT TÔNG RÕ RỆT MÀ <span class="id-blue">KHÔNG HỀ Ê BUỐT — PHÒNG KHÁM SẠCH SẼ CHUẨN 5 SAO.</span>”',
      name: 'Chị Thanh Hà',
      role: 'Khách Hàng Đã Xác Thực · Tẩy Trắng Laser',
      avatar: 'img/doctor-4.jpg',
      photo: 'img/treat-whitening.jpg'
    }
  ];

  let storyIdx = 0;
  const storyQuote = document.getElementById('idStoryQuote');
  const storyName = document.getElementById('idStoryName');
  const storyRole = document.getElementById('idStoryRole');
  const storyAvatar = document.getElementById('idStoryAvatar');
  const storyPhoto = document.getElementById('idStoryPhoto');
  const storyPrev = document.getElementById('idStoryPrev');
  const storyNext = document.getElementById('idStoryNext');

  function renderStory() {
    const s = STORIES[storyIdx];
    if (storyQuote) storyQuote.innerHTML = s.quote;
    if (storyName) storyName.textContent = s.name;
    if (storyRole) storyRole.textContent = s.role;
    if (storyAvatar) storyAvatar.src = s.avatar;
    if (storyPhoto) storyPhoto.src = s.photo;
  }

  if (storyPrev && storyNext) {
    storyPrev.addEventListener('click', () => {
      storyIdx = (storyIdx - 1 + STORIES.length) % STORIES.length;
      renderStory();
    });
    storyNext.addEventListener('click', () => {
      storyIdx = (storyIdx + 1) % STORIES.length;
      renderStory();
    });
  }

  // 5. Toast Helper
  const toastEl = document.getElementById('idToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3600);
  }

  // 6. Appointment Booking Modal & Zalo Redirect
  const modal = document.getElementById('idModal');
  const modalTitle = document.getElementById('idModalTitle');
  const modalClose = document.getElementById('idModalClose');
  const modalForm = document.getElementById('idModalForm');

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
      const name = (document.getElementById('idModalName')?.value || '').trim();
      const phone = (document.getElementById('idModalPhone')?.value || '').trim();
      const service = document.getElementById('idModalService')?.value || '';
      const date = document.getElementById('idModalDate')?.value || 'Sớm nhất có thể';
      const note = (document.getElementById('idModalNote')?.value || '').trim();

      const msg = `Chào Innovation Dental Clinic! Mình muốn đặt lịch khám:\n- Khách hàng: ${name}\n- SĐT/Zalo: ${phone}\n- Dịch vụ: ${service}\n- Ngày dự kiến: ${date}${note ? '\n- Ghi chú: ' + note : ''}`;
      showToast('Đã ghi nhận lịch hẹn! Đang chuyển sang Zalo xác nhận...');
      closeModal();
      modalForm.reset();
      setTimeout(() => {
        window.open('https://zalo.me/0974100372?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      }, 600);
    });
  }
})();
