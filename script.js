// clouds n astro



const cloud1 = document.querySelector(".cloud1");
const cloud2 = document.querySelector(".cloud2");
const cloud3 = document.querySelector(".cloud3");
const cloud4 = document.querySelector(".cloud4");
const cloud5 = document.querySelector(".cloud5");
const cloud6 = document.querySelector(".cloud6");
const cloud7 = document.querySelector(".cloud7");
const cloud8 = document.querySelector(".cloud8");
const astro = document.querySelector(".astro");

let scrollYPos = 0;

window.addEventListener("scroll", () => {
    scrollYPos = window.scrollY;
});

function animate() {

    const t = Date.now() * 0.001; // time in seconds

    cloud1.style.transform = `translateX(${scrollYPos*0.10 + Math.sin(t)*15}px)`;
    cloud2.style.transform = `translateX(${-scrollYPos*0.12 + Math.cos(t)*18}px)`;
    cloud3.style.transform = `translateX(${scrollYPos*0.08 + Math.sin(t*1.3)*20}px)`;
    cloud4.style.transform = `translateX(${-scrollYPos*0.09 + Math.cos(t*1.4)*15}px)`;
    cloud5.style.transform = `translateX(${scrollYPos*0.06 + Math.sin(t*1.2)*12}px)`;
    cloud6.style.transform = `translateX(${-scrollYPos*0.07 + Math.cos(t*1.1)*16}px)`;
    cloud7.style.transform = `translateX(${scrollYPos*0.12 + Math.sin(t*0.8)*10}px)`;
    cloud8.style.transform = `translateX(${-scrollYPos*0.10 + Math.cos(t*1.5)*14}px)`;

    astro.style.transform =
        `translateY(${scrollYPos*0.25 + Math.sin(t*2)*12}px)
         rotate(${scrollYPos*0.03}deg)`;
         

    requestAnimationFrame(animate);
}

animate();

// space station

const about = document.querySelector("#about");
const station = document.querySelector(".station");

function animateStation() {

    const rect = about.getBoundingClientRect();

    // How far the section is from the top of the viewport
    const progress = -rect.top;

    // Continuous floating
    const t = Date.now() * 0.001;

    // Scroll movement + floating
    const moveY = progress * 0.15 + Math.sin(t) * 12;
    const moveX = Math.cos(t * 0.8) * 10;
    const rotate = Math.sin(t * 0.6) * 4;

    station.style.transform =
        `translate(${moveX}px, ${moveY}px) rotate(${rotate}deg)`;

    requestAnimationFrame(animateStation);
}

animateStation();


// moon
const moonSection = document.querySelector("#moon");
const moon = document.querySelector("#moonImg");

window.addEventListener("scroll", () => {

    const rect = moonSection.getBoundingClientRect();

    // Animate only when the section is visible
    if (rect.top < window.innerHeight && rect.bottom > 0) {

        // Progress through the section
        const progress = (window.innerHeight - rect.top);

        // Vertical movement
        const y = progress * 0.06;
        const x = progress * 0.3;

        // Slight horizontal movement
        // const x = Math.sin(progress * 0.01) * 40;

        // Slow rotation
        const rotate = progress * 0.02;

        moon.style.transform = `
            translate(${x}px, ${y}px)
            rotate(${rotate}deg)
        `;
    }

});





// rocket

const rocket = document.querySelector("#rocket");


window.addEventListener("scroll",()=>{

    let scrollTop = window.scrollY;

    let maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;


    let progress = scrollTop / maxScroll;


    let move =
    progress * (window.innerHeight - 200);


    rocket.style.transform =
    `
    translateY(${-move}px)
    rotate(-45deg)
    `;


});