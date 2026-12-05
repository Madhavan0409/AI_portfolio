const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const targets = document.querySelectorAll(
  ".section-head, .project, .about-copy, .timeline, .contact, .stats"
);

if ("IntersectionObserver" in window) {
  targets.forEach((el) => el.classList.add("reveal"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  targets.forEach((el) => observer.observe(el));
}
