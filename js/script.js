// Handle onclick event for mobile navigation button
function handleMenuClick() {
  document.getElementById("header").classList.toggle("nav-open");
}

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scrolling animation with js
const headerEl = document.querySelector(".header");
const allLinks = document.querySelectorAll("a:link");

allLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const href = link.getAttribute("href");

    // Scroll back to top
    if (href === "#")
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    // Scroll to other links
    if (href !== "#" && href.startsWith("#")) {
      const sectionEl = document.querySelector(href);
      sectionEl.scrollIntoView({ behavior: "smooth" });
    }

    // Close mobile naviagtion
    if (link.classList.contains("main-nav-link"))
      headerEl.classList.toggle("nav-open");
  });
});

// Sticky navigation - Style 1
// const sectionHeroEl = document.querySelector(".section-hero");

// const obs = new IntersectionObserver(
//   function (entries) {
//     const ent = entries[0];
//     console.log(ent);

//     if (!ent.isIntersecting) {
//       document.body.classList.add("sticky");
//     }

//     if (ent.isIntersecting) {
//       document.body.classList.remove("sticky");
//     }
//   },
//   {
//     // In the viewport
//     root: null,
//     threshold: 0,
//     rootMargin: "-80px",
//   }
// );
// obs.observe(sectionHeroEl);

// Sticky navigation - Style 2
window.addEventListener("scroll", (e) => {
  if (window.pageYOffset > 0) {
    headerEl.classList.add("nav-shadow");
  } else {
    headerEl.classList.remove("nav-shadow");
  }
});
