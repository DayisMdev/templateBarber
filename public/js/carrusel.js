const cards = [...document.querySelectorAll('.card')];
const total = cards.length;
let active = 0;

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDesc = document.getElementById('modalDesc');
const modalImg = document.getElementById('modalImg');

function renderCarousel(){
  cards.forEach((card, i) => {
    let offset = i - active;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);
    const x = offset * 220;
    const rotate = offset * 22;
    const z = abs === 0 ? 180 : -abs * 120;
    const scale = abs === 0 ? 1 : Math.max(.74, 1 - abs * .09);
    const opacity = abs > 2 ? 0 : 1 - abs * .22;

    card.style.transform = `translateX(calc(-50% + ${x}px)) translateZ(${z}px) rotateY(${rotate}deg) scale(${scale})`;
    card.style.opacity = opacity;
    card.style.filter = abs === 0 ? 'blur(0px)' : 'blur(.4px)';
    card.style.zIndex = String(total - abs);
  });
}

cards.forEach((card, i) => {
  card.addEventListener('click', () => {
    if (i !== active) {
      active = i;
      renderCarousel();
      return;
    }

    modalTitle.textContent = card.dataset.title;
    modalMeta.textContent = card.dataset.meta;
    modalDesc.textContent = card.dataset.desc;
    modalImg.src = card.dataset.img;
    modal.classList.add('active');
  });
});

const services = document.getElementById('services');

services.addEventListener('wheel', (e) => {
  e.preventDefault();
  active = e.deltaY > 0 ? (active + 1) % total : (active - 1 + total) % total;
  renderCarousel();
}, { passive:false });

let touchStartX = 0;
let touchCurrentX = 0;
let isDragging = false;

services.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchCurrentX = touchStartX;
  isDragging = true;
}, { passive:true });

services.addEventListener('touchmove', (e) => {
  if (!isDragging) return;

  touchCurrentX = e.changedTouches[0].clientX;
  const drag = Math.max(-45, Math.min(45, (touchCurrentX - touchStartX) * 0.18));

  cards.forEach((card, i) => {
    let offset = i - active;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);
    const x = offset * 220 + drag;
    const rotate = offset * 22 + drag * 0.08;
    const z = abs === 0 ? 180 - Math.abs(drag) * 0.4 : -abs * 120;
    const scale = abs === 0 ? 1 : Math.max(.74, 1 - abs * .09);

    card.style.transform = `translateX(calc(-50% + ${x}px)) translateZ(${z}px) rotateY(${rotate}deg) scale(${scale})`;
  });
}, { passive:true });

services.addEventListener('touchend', (e) => {
  if (!isDragging) return;

  isDragging = false;
  const touchEndX = e.changedTouches[0].clientX;
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) >= 35) {
    active = diff > 0
      ? (active + 1) % total
      : (active - 1 + total) % total;
  }

  renderCarousel();
}, { passive:true });

document.getElementById('close').addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('active');
});

renderCarousel();