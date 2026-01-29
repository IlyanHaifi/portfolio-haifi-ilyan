const fills = document.querySelectorAll('.fill');

const observerBarre = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const percent = entry.target.dataset.percent;
      entry.target.style.width = percent + "%";
    }
  });
}, { threshold: 0.5 });

fills.forEach(fill => observerBarre.observe(fill));
