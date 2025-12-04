function initRevealAnimations() {
  const revealEls = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("reveal--visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16
    }
  );

  revealEls.forEach((el) => {
    // hero уже показан изначально
    if (!el.classList.contains("hero")) {
      observer.observe(el);
    }
  });
}

function markRevealItems() {
  const featureCards = document.querySelectorAll(".feature-card");
  featureCards.forEach((card, index) => {
    card.classList.add("reveal");
    if (index % 3 === 1) {
      card.classList.add("reveal--delay-sm");
    } else if (index % 3 === 2) {
      card.classList.add("reveal--delay-md");
    }
  });

  const screenCards = document.querySelectorAll(".screen-card");
  screenCards.forEach((card, index) => {
    card.classList.add("reveal");
    if (index % 3 === 1) {
      card.classList.add("reveal--delay-sm");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initRevealAnimations();
  markRevealItems();
});
