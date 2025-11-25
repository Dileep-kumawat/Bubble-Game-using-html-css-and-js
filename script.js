let startBtn = document.querySelector("button")
let bPanel = document.querySelector("#bottomPanel")
let highSc = document.querySelector("#highScore span")

let timer = 60;
let hit = 0;
let score = 0;
let highscore = localStorage.getItem("highscore");

if (highscore === null) {
    highscore = 0;
} else {
    highscore = Number(highscore);
    highSc.textContent = highscore;
}

function makeBubble() {
    let clutter = "";

    for (let i = 1; i <= 126; i++) {
        let rn = Math.floor(Math.random() * 10);
        clutter += `<div class="bubble">${rn}</div>`
    }

    bPanel.innerHTML = clutter;
}

function startTimer() {
    let timerId = setInterval(() => {
        if (timer > 0) {
            timer--;
            document.querySelector("#timer span").textContent = timer;
        } else {
            clearInterval(timerId);
            bPanel.innerHTML = `<h1>Game over</h1>`;
            startBtn.style.display = "block";
            startBtn.textContent = "Start New Game"
            startBtn.style.top = "60%";
            if (score > highscore) {
                localStorage.setItem("highscore", score);
                highscore = score;
                highSc.textContent = highscore;
            }
        }
    }, 1000);
}

function generateHit() {
    hit = Math.floor(Math.random() * 10);
    document.querySelector("#hit span").textContent = hit;
}

function increaseScore() {
    score += 10;
    document.querySelector("#score span").textContent = score;
}

startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    timer = 60;
    score = -10;
    increaseScore();
    makeBubble();
    startTimer();
    generateHit();
});

bPanel.addEventListener("click", (dets) => {
    if (dets.target.matches(".bubble")) {
        if (hit === Number(dets.target.textContent)) {
            increaseScore();
            makeBubble();
            generateHit();
        }
    }
});