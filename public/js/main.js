/**
 * =============================================
 *  MAIN.JS - shared behaviour for both pages
 * =============================================
 * Navigation, booking enquiry, gallery, room filter, motion.
 * showToast() and the navbar scroll state come from api.js.
 */

const $  = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initDates();
  initBookingBar();
  initAmenities();
  initGallery();
  initRoomFilter();
  initEnquiryFromURL();
  initMotion();
  initHashTarget();
});

// Land on /#contact (etc.) after layout and ScrollTrigger have settled
function initHashTarget() {
  const id = window.location.hash.slice(1);
  const target = id && document.getElementById(id);
  if (!target) return;
  const jump = () => setTimeout(() => {
    target.scrollIntoView({ behavior: 'instant' });
    // as before: drop #contact so a refresh starts at the top
    if (id === 'contact') history.replaceState(null, '', location.pathname + location.search);
  }, 150);
  if (document.readyState === 'complete') jump();
  else window.addEventListener('load', jump, { once: true });
}

// ── Mobile menu ───────────────────────────────────────────────────────────────
function setMenu(open) {
  const links = $('#navLinks');
  const button = $('#hamburger');
  if (!links || !button) return;
  links.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

function initMenu() {
  const button = $('#hamburger');
  if (!button) return;
  button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));
  window.dispatchEvent(new Event('scroll')); // sync header if the page loads mid-scroll
}

// ── Dates (local time, check-out always after check-in) ───────────────────────
function isoLocal(date) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function nextDay(iso) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + 1);
  return isoLocal(d);
}

const datePairs = [['#heroCheckIn', '#heroCheckOut'], ['#contactCheckIn', '#contactCheckOut']];

function setDefaultDates() {
  const today = isoLocal(new Date());
  datePairs.forEach(([a, b]) => {
    const checkIn = $(a), checkOut = $(b);
    if (!checkIn || !checkOut) return;
    checkIn.min = today;
    checkIn.value = today;
    checkOut.min = nextDay(today);
    checkOut.value = nextDay(today);
  });
}

function initDates() {
  setDefaultDates();
  datePairs.forEach(([a, b]) => {
    const checkIn = $(a), checkOut = $(b);
    if (!checkIn || !checkOut) return;
    checkIn.addEventListener('change', () => {
      if (!checkIn.value) return;
      checkOut.min = nextDay(checkIn.value);
      if (checkOut.value <= checkIn.value) checkOut.value = checkOut.min;
    });
  });
}

// ── Booking ───────────────────────────────────────────────────────────────────
window.handleBookingRedirect = function (roomType = '') {
  const section = $('#contact');
  if (!section) {
    window.location.href = `/?room=${encodeURIComponent(roomType)}#contact`;
    return;
  }
  if (roomType) $('#contactRoomType').value = roomType;
  section.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
};

// The hero bar only pre-fills the enquiry form; submission is unchanged.
function initBookingBar() {
  const bar = $('#bookingBar');
  if (!bar) return;
  bar.addEventListener('submit', e => {
    e.preventDefault();
    $('#contactCheckIn').value  = $('#heroCheckIn').value;
    $('#contactCheckOut').min   = $('#heroCheckOut').min;
    $('#contactCheckOut').value = $('#heroCheckOut').value;
    $('#contactGuests').value   = $('#heroGuests').value;
    window.handleBookingRedirect($('#heroRoom').value);
    $('#contactName').focus({ preventScroll: true });
  });
}

function initEnquiryFromURL() {
  const room = new URLSearchParams(window.location.search).get('room');
  const select = $('#contactRoomType');
  if (select && room && [...select.options].some(o => o.value === room)) select.value = room;
}

window.submitContactForm = async function (e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const orig = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Sending…';

  const payload = {
    subject:  'New Booking Request',
    name:     $('#contactName').value,
    phone:    $('#contactPhone').value,
    email:    $('#contactEmail').value,
    checkIn:  $('#contactCheckIn').value,
    checkOut: $('#contactCheckOut').value,
    guests:   $('#contactGuests').value,
    roomName: $('#contactRoomType').value,
    message:  $('#contactMessage').value,
  };

  try {
    const res = await fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.success) {
      showToast('Booking request sent. We will contact you soon.', 'success');
      form.reset();
      setDefaultDates();
    } else {
      showToast('Could not send your request. Please try again or call us.', 'warning');
    }
  } catch (err) {
    showToast('Network error. Please try again or call us.', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = orig;
  }
};

// ── Amenities: photograph follows the entry being read ────────────────────────
function initAmenities() {
  const items = $$('.amenity');
  const stage = $$('.amenity-stage img');
  if (!items.length) return;

  const activate = index => {
    items.forEach((el, i) => el.classList.toggle('on', i === index));
    stage.forEach((el, i) => el.classList.toggle('on', i === index));
  };
  activate(0);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) activate(items.indexOf(entry.target)); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  items.forEach(el => observer.observe(el));
}

// ── Gallery filter and lightbox ───────────────────────────────────────────────
function initGallery() {
  const gallery = $('#galleryGrid');
  const tabs = $$('#galleryTabs button');
  const more = $('#galleryMore');
  let category = 'all';
  let expanded = false;

  const matches = shot => category === 'all' || shot.dataset.cat === category;

  function render() {
    $$('.shot', gallery).forEach(shot => {
      const folded = category === 'all' && !expanded && shot.hasAttribute('data-more');
      shot.hidden = !matches(shot) || folded;
    });
    if (more) {
      more.hidden = category !== 'all';
      more.textContent = expanded ? 'Show fewer' : `View all ${$$('.shot', gallery).length} photographs`;
    }
    window.ScrollTrigger?.refresh();
  }

  if (gallery) {
    tabs.forEach(tab => tab.addEventListener('click', () => {
      category = tab.dataset.filter;
      tabs.forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
      render();
    }));
    more?.addEventListener('click', () => { expanded = !expanded; render(); });
    render();
  }

  const box = $('#lightbox');
  if (!box) return;
  const img = $('img', box);
  const caption = $('p', box);
  let set = [];
  let index = 0;

  function show(i) {
    index = (i + set.length) % set.length;
    const source = $('img', set[index]);
    img.src = source.getAttribute('src');
    img.alt = source.alt;
    caption.textContent = `${set[index].dataset.caption} · ${index + 1} of ${set.length}`;
  }

  $$('.shot').forEach(shot => shot.addEventListener('click', () => {
    // browse within the current gallery filter, or within one room's photographs
    set = shot.closest('#galleryGrid')
      ? $$('.shot', gallery).filter(matches)
      : $$('.shot', shot.closest('.room-photos'));
    show(set.indexOf(shot));
    box.showModal();
    document.body.style.overflow = 'hidden';
  }));

  $('.lb-close', box).addEventListener('click', () => box.close());
  $('.lb-prev', box).addEventListener('click', () => show(index - 1));
  $('.lb-next', box).addEventListener('click', () => show(index + 1));
  box.addEventListener('close', () => { document.body.style.overflow = ''; });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  let startX = null;
  box.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (startX === null) return;
    const delta = e.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 50) show(index + (delta < 0 ? 1 : -1));
    startX = null;
  }, { passive: true });
}

// ── Rooms page filter (?type=Deluxe | Premium | Family) ───────────────────────
function initRoomFilter() {
  const tabs = $$('#roomTabs button');
  if (!tabs.length) return;
  const rooms = $$('.room');

  const filter = type => {
    if (!tabs.some(t => t.dataset.filter === type)) type = 'all';
    tabs.forEach(t => t.setAttribute('aria-pressed', String(t.dataset.filter === type)));
    rooms.forEach(room => { room.hidden = type !== 'all' && room.dataset.type !== type; });
    rooms.forEach(room => room.classList.remove('first-visible'));
    rooms.find(room => !room.hidden)?.classList.add('first-visible');
    window.ScrollTrigger?.refresh();
  };

  tabs.forEach(t => t.addEventListener('click', () => filter(t.dataset.filter)));
  filter(new URLSearchParams(window.location.search).get('type') || 'all');
}

// ── Motion (progressive: the page is complete without GSAP) ───────────────────
function initMotion() {
  if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Hero: one slow settle on load, then a gentle parallax
  if ($('.hero')) {
    gsap.from('.hero-media img', { scale: 1.12, duration: 2.4, ease: 'power2.out' });
    gsap.from('.hero-copy > *, .booking-bar', { y: 36, opacity: 0, duration: 1.1, stagger: .12, delay: .2, ease: 'power3.out', clearProps: 'all' });
    gsap.to('.hero-media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // Text rises into place
  $$('[data-reveal]').forEach(el => {
    gsap.from(el, { y: 32, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // Photographs unveil from the bottom edge
  $$('[data-unveil]').forEach(el => {
    gsap.fromTo(el,
      { clipPath: 'inset(18% 0% 0% 0%)', opacity: .2 },
      { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.2, ease: 'power3.out', clearProps: 'clipPath,opacity', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });

  // Wide aerial drifts as it passes
  if ($('.panorama')) {
    gsap.fromTo('.panorama img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.panorama', scrub: true } });
  }

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
