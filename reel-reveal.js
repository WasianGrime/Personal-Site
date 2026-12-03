(function () {
  if (!window.matchMedia || !window.matchMedia("(hover: none)").matches) return;

  var cards = Array.prototype.slice.call(document.querySelectorAll(".reel-wrap"))
    .map(function (wrap) { return wrap.closest(".card"); })
    .filter(Boolean);

  function reveal(card) { card.classList.add("is-on"); }

  if (!("IntersectionObserver" in window)) {
    cards.forEach(reveal);
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  cards.forEach(function (card) { io.observe(card); });
})();
