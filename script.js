const container = document.querySelector('.container');
const revealImg = document.querySelector('.img-reveal');

container.addEventListener('mousemove', (e) => {
  const rect = container.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  revealImg.style.clipPath =
    `circle(100px at ${x}px ${y}px)`;   // 🔹 hover size
});

container.addEventListener('mouseleave', () => {
  revealImg.style.clipPath =
    `circle(0px at 50% 50%)`;
});
