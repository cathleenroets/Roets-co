// Scroll to Top Button
let scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "Top";
scrollBtn.classList.add("scroll-btn");
document.body.appendChild(scrollBtn);

// Scroll Button functionality
scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

// Show scroll button after user scrolls down 100px
window.onscroll = () => {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
};
