// =============================
// script.js (Part 3)
// =============================

// AOS Animation
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// =============================
// Typing Animation
// =============================

const typingElement = document.querySelector(".typing");

const words = [
    "AI Developer",
    "Machine Learning Enthusiast",
    "Full Stack Developer",
    "Computer Vision Learner",
    "Problem Solver",
    "Tech Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent = currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingElement.textContent = currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 100);

}

typeEffect();

// =============================
// Sticky Header
// =============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.background = "rgba(6,11,24,0.92)";
        header.style.boxShadow = "0 10px 35px rgba(0,0,0,.35)";

    } else {

        header.style.background = "rgba(6,11,24,.65)";
        header.style.boxShadow = "none";

    }

});

// =============================
// Mobile Menu
// =============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {

        navbar.style.display = "flex";
        navbar.style.flexDirection = "column";
        navbar.style.position = "absolute";
        navbar.style.top = "85px";
        navbar.style.right = "20px";
        navbar.style.width = "230px";
        navbar.style.padding = "20px";
        navbar.style.borderRadius = "18px";
        navbar.style.background = "rgba(8,17,29,.97)";
        navbar.style.backdropFilter = "blur(20px)";
        navbar.style.border = "1px solid rgba(255,255,255,.08)";
        navbar.style.gap = "20px";

        menuBtn.innerHTML = '<i class="fas fa-times"></i>';

    } else {

        navbar.removeAttribute("style");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    }

});

// =============================
// Close Mobile Menu
// =============================

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth <= 768) {

            navbar.classList.remove("active");
            navbar.removeAttribute("style");

            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

        }

    });

});

// =============================
// Active Navigation
// =============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =============================
// Active Link Style
// =============================

const style = document.createElement("style");

style.innerHTML = `
.navbar a.active{
    color:#00bfff;
}
`;

document.head.appendChild(style);

// =============================
// Hero Floating Animation
// =============================

const heroCircle = document.querySelector(".glass-circle");

if(heroCircle){

setInterval(()=>{

heroCircle.animate(

[
{
transform:"translateY(0px)"
},
{
transform:"translateY(-12px)"
},
{
transform:"translateY(0px)"
}
],

{
duration:3500,
iterations:1,
easing:"ease-in-out"
}

);

},3500);

}

// =============================
// Reveal Cards on Hover
// =============================

const cards = document.querySelectorAll(
".glass,.project-card,.skill-card,.certificate-card,.achievement"
);

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.02)";
card.style.transition=".35s";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px) scale(1)";

});

});

// =============================
// Smooth Scroll
// =============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

// =============================
// Scroll Progress Bar
// =============================

const progress=document.createElement("div");

progress.id="progressBar";

document.body.appendChild(progress);

const progressStyle=document.createElement("style");

progressStyle.innerHTML=`

#progressBar{

position:fixed;

top:0;

left:0;

height:4px;

width:0%;

background:linear-gradient(90deg,#00c6ff,#0072ff);

z-index:99999;

}

`;

document.head.appendChild(progressStyle);

window.addEventListener("scroll",()=>{

const scrollTop=document.documentElement.scrollTop;

const scrollHeight=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const percent=(scrollTop/scrollHeight)*100;

progress.style.width=percent+"%";

});

// =============================
// Current Year Footer
// =============================

const footer=document.querySelector("footer p");

if(footer){

footer.innerHTML=`© ${new Date().getFullYear()} Aishwarya Artham | AI | ML | Full Stack Developer`;

}

// =============================
// Console Message
// =============================

console.log("%cWelcome to Aishwarya Artham's Portfolio",
"color:#00bfff;font-size:18px;font-weight:bold;");

console.log("%cDesigned with ❤️ using HTML, CSS & JavaScript",
"color:#ffffff;font-size:14px;");