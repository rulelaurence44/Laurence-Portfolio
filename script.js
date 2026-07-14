// ================================
// Mobile Menu
// ================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ================================
// Close Menu After Clicking a Link
// ================================

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ================================
// Navbar Shadow on Scroll
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 30){
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.4)";
    }else{
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,.2)";
    }

});

// ================================
// Fade Animation
// ================================

const sections = document.querySelectorAll("section");

function revealSections(){

    sections.forEach(section=>{

        const windowHeight = window.innerHeight;

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < windowHeight - 120){

            section.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();

// ================================
// Active Navigation
// ================================

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop;

        if(scrollY >= sectionTop - 150){

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});