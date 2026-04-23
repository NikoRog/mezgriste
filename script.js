// Lagane animacije i kontrole. Igra se učitava tek posle klika.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const savedTheme = localStorage.getItem("theme");
document.body.dataset.theme = savedTheme || "light";

document.querySelectorAll(".theme-toggle").forEach((button) => {
  const updateLabel = () => {
    button.textContent = document.body.dataset.theme === "light" ? "tamno" : "svetlo";
  };

  updateLabel();
  button.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "light" ? "dark" : "light";
    document.body.dataset.theme = nextTheme;
    localStorage.setItem("theme", nextTheme);
    updateLabel();
  });
});

document.querySelectorAll(".game-loader").forEach((loader) => {
  const button = loader.querySelector(".launch-game");
  if (!button) return;

  button.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.className = "embed-frame";
    iframe.src = loader.dataset.gameSrc;
    iframe.title = loader.dataset.gameTitle;
    iframe.loading = "lazy";
    iframe.allowFullscreen = true;
    iframe.width = "1280";
    iframe.height = "740";
    iframe.setAttribute("frameborder", "0");

    loader.replaceWith(iframe);
  });
});

document.querySelectorAll(".top-button").forEach((button) => {
  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
