// Optional: add seal wiggle effect
const envelope = document.querySelector('.envelope');
envelope.addEventListener('mouseenter', () => {
  const seal = envelope.querySelector('.seal');
  seal.animate([
    { transform: 'translate(-50%,-50%) rotate(0deg)' },
    { transform: 'translate(-50%,-50%) rotate(-8deg)' },
    { transform: 'translate(-50%,-50%) rotate(6deg)' },
    { transform: 'translate(-50%,-50%) rotate(0deg)' }
  ], { duration:700, iterations:1 });
});
