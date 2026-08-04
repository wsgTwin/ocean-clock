const time = document.getElementById("time");
const date = document.getElementById("date");
const fullscreenHint = document.getElementById("fullscreenHint");
const stars = document.getElementById("stars");

function updateClock() {

    const now = new Date();

    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const seconds = now.getSeconds().toString().padStart(2, "0");

    time.textContent = `${hours}:${minutes}:${seconds}`;

    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

    const months = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    date.textContent =
        `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

updateClock();
setInterval(updateClock,1000);

/* Mouse */

let mouseTimer;

document.addEventListener("mousemove",()=>{

    document.body.style.cursor="default";

    clearTimeout(mouseTimer);

    mouseTimer=setTimeout(()=>{

        document.body.style.cursor="none";

    },3000);

});

/* Fullscreen */

document.addEventListener("keydown",(event)=>{

    if(event.key.toLowerCase()==="f"){

        if(!document.fullscreenElement){

            document.documentElement.requestFullscreen();

        }else{

            document.exitFullscreen();

        }

    }

});

/* Hint */

let hintTimer;

function showHint(){

    fullscreenHint.classList.remove("hidden");

    clearTimeout(hintTimer);

    hintTimer=setTimeout(()=>{

        fullscreenHint.classList.add("hidden");

    },5000);

}

showHint();

document.addEventListener("mousemove",showHint);

/* Generate stars */

for(let i=0;i<200;i++){

    const star=document.createElement("div");

    star.classList.add("star");

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*65+"%";

    const size=Math.random()*3+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.animationDuration=(2+Math.random()*4)+"s";

    star.style.opacity=Math.random();

    stars.appendChild(star);

}


/* ===== Ocean Canvas ===== */

const canvas = document.getElementById("oceanCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight * 0.4;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

let waveOffset = 0;

function drawOcean(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Dark ocean background
    ctx.fillStyle = "#08263b";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    // Draw wave lines
    for(let y = 0; y < canvas.height; y += 18){

        ctx.beginPath();

        for(let x = 0; x <= canvas.width; x += 10){

            const wave =
                Math.sin((x + waveOffset) * 0.02 + y * 0.05) * 4;

            ctx.lineTo(x, y + wave);

        }

        ctx.strokeStyle = "rgba(130,190,255,0.18)";
        ctx.lineWidth = 2;
        ctx.stroke();

    }

    waveOffset += 1;

    requestAnimationFrame(drawOcean);

}

drawOcean();

/* ===== Shooting Stars ===== */

const shootingContainer = document.getElementById("shootingStars");

function createShootingStar(){

    const star = document.createElement("div");

    star.className = "shooting-star";

    star.style.left = (Math.random() * 70) + "%";
    star.style.top = (Math.random() * 35) + "%";

    shootingContainer.appendChild(star);

    const animation = star.animate(

        [
            {
                transform:"translate(0,0) rotate(-35deg)",
                opacity:0
            },

            {
                opacity:1,
                offset:0.1
            },

            {
                transform:"translate(450px,220px) rotate(-35deg)",
                opacity:0
            }

        ],

        {
            duration:1200,
            easing:"ease-out"
        }

    );

    animation.onfinish = () => star.remove();

    const next =
        20000 + Math.random() * 40000;

    setTimeout(createShootingStar,next);

}

setTimeout(createShootingStar,5000);