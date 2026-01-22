
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("skeleton").style.display = "none";
        document.getElementById("content").classList.remove("d-none");
    }, 800); // you can reduce or increase this
});

//==================================================================
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".project-card, .tech-item").forEach(el => {
    observer.observe(el);
});
