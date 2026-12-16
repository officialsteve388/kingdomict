
// =================================
// MOBILE NAVIGATION FUNCTIONALITY
// =================================

const menuToggle = document.getElementById("menuToggle");
const mainNavigation = document.getElementById("mainNavigation");

if (menuToggle && mainNavigation) {

    menuToggle.addEventListener("click", function () {

        mainNavigation.classList.toggle("show");

        const isExpanded = mainNavigation.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isExpanded);

        menuToggle.setAttribute(
            "aria-label",
            isExpanded ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isExpanded ? "✕" : "☰";

    });

}



// Automatically update the footer copyright year
const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
