const menubtn = document.querySelector(".menu-btn");
const navlinks = document.querySelector(".nav-links");

menubtn.addEventListener("click", () => {
    navlinks.classList.toggle("mobile-menu");
});

// Redirect only elements with .error-link
document.querySelectorAll(".error-link").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.href = "404.html";
    });
});