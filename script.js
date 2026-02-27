const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinBtn = document.getElementById("spinBtn");
const result = document.getElementById("result");

const spinSound = document.getElementById("spinSound");
const tickSound = document.getElementById("tickSound");
const winSound = document.getElementById("winSound");

const options = [
    "Double Your Capital",
    "Secret Multiplier",
    "Reverse Rankings",
    "Wild Card (Judge)",
    "Golden Asset",
    "Market Shock"
];

const colors = [
    "#FFD700",
    "#FFA500",
    "#FFC300",
    "#FFB000",
    "#FF8C00",
    "#FFAA33"
];

const arc = Math.PI * 2 / options.length;
let angle = 0;
let spinning = false;

function drawWheel() {
    for (let i = 0; i < options.length; i++) {
        ctx.beginPath();
        ctx.fillStyle = colors[i];
        ctx.moveTo(250, 250);
        ctx.arc(250, 250, 250, arc * i + angle, arc * (i + 1) + angle);
        ctx.fill();

        ctx.save();
        ctx.translate(250, 250);
        ctx.rotate(arc * i + arc / 2 + angle);
        ctx.fillStyle = "#111";
        ctx.font = "bold 16px Arial";
        ctx.fillText(options[i], 80, 10);
        ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(250, 250, 60, 0, Math.PI * 2);
    ctx.fillStyle = "#000";
    ctx.fill();
    ctx.strokeStyle = "gold";
    ctx.lineWidth = 5;
    ctx.stroke();
}

function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
}

function spinWheel() {
    if (spinning) return;
    spinning = true;

    canvas.classList.add("spinning-glow");

    spinSound.loop = true;
    spinSound.currentTime = 0;
    spinSound.play();

    const totalRotation = Math.random() * 2000 + 4000;
    const duration = 5000;
    const start = performance.now();

    function animate(time) {
        const elapsed = time - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOut(progress);

        angle = (totalRotation * eased) * Math.PI / 180;

        ctx.clearRect(0, 0, 500, 500);
        drawWheel();

        if (progress > 0.7 && Math.random() < 0.1) {
            tickSound.currentTime = 0;
            tickSound.play();
        }

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            spinning = false;
            canvas.classList.remove("spinning-glow");

            spinSound.loop = false;
            spinSound.pause();

            winSound.play();
            showResult();
        }
    }

    requestAnimationFrame(animate);
}

function showResult() {
    let degrees = angle * 180 / Math.PI + 90;
    let index = Math.floor((360 - (degrees % 360)) / (360 / options.length));
    result.innerText = "You got: " + options[index];
}

drawWheel();
spinBtn.addEventListener("click", spinWheel);