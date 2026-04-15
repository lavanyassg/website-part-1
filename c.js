let slides = document.querySelectorAll(".slide");
let index = 0;


function showNextSlide() {
    slides[index].classList.remove("active")
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}
setInterval(showNextSlide,2259)


const menutoggle = document.querySelector(".menu-toggle")
const navlinks = document.querySelector(".nav-links")

menutoggle.addEventListener("click",()  => {
    navlinks.classList.toggle("show");
});