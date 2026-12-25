// Typing effect
const text = ["websites.", "web apps.", "Java applications."];
let i = 0, j = 0, deleting = false;

function type() {
    let word = text[i];
    document.getElementById("typing").textContent =
        word.substring(0, j);

    if (!deleting) {
        j++;
        if (j > word.length) {
            deleting = true;
            return setTimeout(type, 1000);
        }
    } else {
        j--;
        if (j < 0) {
            deleting = false;
            i = (i + 1) % text.length;
        }
    }

    setTimeout(type, deleting ? 50 : 100);
}

type();


// Mobile menu
const menu = document.getElementById("menuBtn");
const nav = document.getElementById("navLinks");

menu.onclick = () => nav.classList.toggle("show");


// Dark mode
document.getElementById("themeBtn").onclick = () => {
    document.body.classList.toggle("dark");
};


// Project filter
document.querySelectorAll(".filter").forEach(btn => {

    btn.onclick = () => {

        document.querySelectorAll(".filter")
            .forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        let filter = btn.dataset.filter;

        document.querySelectorAll(".project-card")
            .forEach(card => {

                card.style.display =
                    filter === "all" ||
                    card.dataset.category === filter
                        ? "block"
                        : "none";
            });
    };
});


// Scroll reveal
const reveal = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting)
            entry.target.classList.add("show");

    });

});

document.querySelectorAll(".reveal")
    .forEach(el => reveal.observe(el));


// Scroll to top
const topBtn = document.getElementById("scrollTop");

window.onscroll = () => {

    topBtn.classList.toggle(
        "show",
        window.scrollY > 400
    );

};

topBtn.onclick = () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};