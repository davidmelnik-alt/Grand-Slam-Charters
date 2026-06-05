const galleryButtons = document.querySelectorAll("[data-lightbox]");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox img");
const lightboxClose = document.querySelector(".lightbox button");

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const src = button.getAttribute("data-lightbox");
    if (!src || !lightbox || !lightboxImage) return;
    lightboxImage.src = src;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const forms = document.querySelectorAll("[data-quote-form]");
forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const trip = data.get("trip") || "charter";
    const name = data.get("name") || "";
    const phone = data.get("phone") || "";
    const date = data.get("date") || "";
    const message = data.get("message") || "";
    const subject = encodeURIComponent(`Grand Slam Charter Request - ${trip}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nPreferred date: ${date}\nTrip style: ${trip}\n\nDetails:\n${message}\n\nPlease call (305) 522-4273 for fastest confirmation.`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
});
