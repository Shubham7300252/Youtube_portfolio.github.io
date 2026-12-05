const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const selected = button.dataset.filter;
  projects.forEach(project => {
    project.hidden = selected !== "all" && project.dataset.category !== selected;
  });
}));
const lightbox = document.getElementById("lightbox");
const preview = lightbox.querySelector("img");
const caption = lightbox.querySelector(".lightbox-caption");
function closePreview(){ lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
projects.forEach(project => project.addEventListener("click", () => {
  const img = project.querySelector("img");
  preview.src = img.src;
  preview.alt = img.alt;
  caption.textContent = `${project.dataset.title} — ${project.dataset.type}`;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}));
lightbox.querySelector(".lightbox-close").addEventListener("click", closePreview);
lightbox.addEventListener("click", event => { if(event.target === lightbox) closePreview(); });
document.addEventListener("keydown", event => { if(event.key === "Escape") closePreview(); });
