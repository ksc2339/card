/* ─── 야구장 잔디 줄무늬 배경 ─── */
const fieldCanvas = document.getElementById('fieldBg');
const fc = fieldCanvas.getContext('2d');

function drawField() {
  fieldCanvas.width = window.innerWidth;
  fieldCanvas.height = window.innerHeight;
  const W = fieldCanvas.width, H = fieldCanvas.height;
  const stripeW = 80;
  const colors = ['rgba(20,70,20,0.55)', 'rgba(30,90,30,0.55)'];
  for (let x = 0; x < W; x += stripeW) {
    fc.fillStyle = colors[Math.floor(x / stripeW) % 2];
    fc.fillRect(x, 0, stripeW, H);
  }
  // 파울 라인 느낌의 흰 선
  fc.strokeStyle = 'rgba(255,255,255,0.07)';
  fc.lineWidth = 2;
  // 세로선
  for (let x = 0; x < W; x += stripeW) {
    fc.beginPath(); fc.moveTo(x, 0); fc.lineTo(x, H); fc.stroke();
  }
  // 다이아몬드 느낌 원호 (내야)
  fc.strokeStyle = 'rgba(255,255,255,0.05)';
  fc.lineWidth = 60;
  fc.beginPath();
  fc.arc(W / 2, H + 100, H * 0.9, Math.PI, 0);
  fc.stroke();
}

drawField();
window.addEventListener('resize', drawField);

/* ─── 배경 파티클 ─── */
const container = document.getElementById('particles');
for (let i = 0; i < 22; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 6 + 3;
  p.style.cssText = `
    width: ${size}px; height: ${size}px;
    left: ${Math.random() * 100}%;
    animation-duration: ${Math.random() * 12 + 8}s;
    animation-delay: ${Math.random() * 10}s;
  `;
  container.appendChild(p);
}

/* ─── 카드 마우스 기울기 효과 ─── */
const wrapper = document.getElementById('cardWrapper');
const card = document.getElementById('card');

wrapper.addEventListener('mousemove', (e) => {
  const rect = wrapper.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  const rotY = (x / rect.width) * 18;
  const rotX = -(y / rect.height) * 18;
  card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
  card.style.boxShadow = `${-rotY * 1.5}px ${rotX * 1.5}px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08) inset`;
});

wrapper.addEventListener('mouseleave', () => {
  card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
  card.style.boxShadow = '';
});

/* ─── 이메일 클릭 → 클립보드 복사 ─── */
const emailBtn = document.getElementById('emailBtn');
const toast = document.getElementById('toast');

emailBtn.addEventListener('click', (e) => {
  e.preventDefault();
  navigator.clipboard.writeText('ksc2339@gmail.com').then(() => {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  });
});
