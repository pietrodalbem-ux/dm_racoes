const introScreen = document.getElementById("intro-screen");
const header = document.querySelector(".header");
const heroMetrics = document.getElementById("hero-metrics");

window.addEventListener("load", () => {
  if (introScreen) {
    setTimeout(() => {
      introScreen.classList.add("hidden");
    }, 1100);
  }
});

const revealItems = document.querySelectorAll(".reveal");

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener("scroll", () => {
  if (!header) {
    return;
  }

  if (window.scrollY > 18) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

if (heroMetrics) {
  heroMetrics.addEventListener("mousemove", (event) => {
    const bounds = heroMetrics.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    const rotateY = ((x / bounds.width) - 0.5) * 8;
    const rotateX = ((0.5 - y / bounds.height)) * 6;

    heroMetrics.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  heroMetrics.addEventListener("mouseleave", () => {
    heroMetrics.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
}

const storeSelect = document.getElementById("store-select");
const openWhatsappButton = document.getElementById("open-whatsapp");

if (storeSelect && openWhatsappButton) {
  openWhatsappButton.addEventListener("click", () => {
    const storePhone = storeSelect.value;
    const storeName = storeSelect.options[storeSelect.selectedIndex].text;
    const message = encodeURIComponent(`Ola! Quero atendimento da ${storeName}.`);
    window.open(`https://wa.me/${storePhone}?text=${message}`, "_blank", "noopener,noreferrer");
  });
}
