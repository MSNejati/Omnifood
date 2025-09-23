// Handle onclick event for mobile navigation button
function handleMenuClick() {
  document.getElementById("header").classList.toggle("nav-open");
}

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
