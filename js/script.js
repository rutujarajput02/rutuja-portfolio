
document.addEventListener("DOMContentLoaded", function () {

    // Close mobile navigation after clicking a link
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navMenu = document.querySelector(".navbar-collapse");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (navMenu && navMenu.classList.contains("show")) {
                const collapse = bootstrap.Collapse.getOrCreateInstance(navMenu);
                collapse.hide();
            }
        });
    });

});

