const carrossel = document.querySelector('.portfolio-carrossel');
const prev = document.querySelector('.prev-btn');
const next = document.querySelector('.next-btn');

next.addEventListener('click', () => {
    carrossel.scrollBy({ left: 320, behavior: 'smooth' });
});

prev.addEventListener('click', () => {
    carrossel.scrollBy({ left: -320, behavior: 'smooth' });
});