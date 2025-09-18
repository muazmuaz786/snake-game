const canvas = document.getElementById("gameCanvas");
let p1Score = document.querySelector(".p1Score");
let p2Score = document.querySelector(".p2Score");
const ctx = canvas.getContext("2d");

let P1Dir = "up";
let P2Dir = "left";

let P1X = 0;
let P1Y = 0;

let P2X = 500;
let P2Y = 0;

let P1Player = [{x: P1X, y: P1Y}];
let P2Player = [{x: P2X, y: P2Y}];

let appleP1 = {x: 100, y: 100};
let appleP2 = {x: 600, y: 100};

let intervalId = null;

let isGameRunning = false;
let winner = null;


// function drawSnakeP1() {
//     ctx.fillStyle = "green";
//     ctx.beginPath();
//     ctx.arc(P1X + 10, P1Y + 10, 8, 0, Math.PI * 2);
//     ctx.fill();

//     ctx.fillStyle = "black";
//     ctx.beginPath();
//     if (P1Dir === "right") {
//         ctx.arc(P1X + 13, P1Y + 7, 2, 0, Math.PI); // 오른쪽 눈
//         ctx.arc(P1X + 13, P1Y + 13, 2, 0, Math.PI); // 오른쪽 눈
//     } else if (P1Dir === "left") {
//         ctx.arc(P1X + 7, P1Y + 7, 2, 0, Math.PI);
//         ctx.arc(P1X + 7, P1Y + 13, 2, 0, Math.PI);
//     } else if (P1Dir === "up") {
//         ctx.arc(P1X + 7, P1Y + 7, 2, 0, Math.PI);
//         ctx.arc(P1X + 13, P1Y + 7, 2, 0, Math.PI);
//     } else if (P1Dir === "down") {
//         ctx.arc(P1X + 7, P1Y + 13, 2, 0, Math.PI);
//         ctx.arc(P1X + 13, P1Y + 13, 2, 0, Math.PI);
//     }
//     ctx.fill();
// }

// function drawSnakeP2() {
//     ctx.fillStyle = "blue";
//     ctx.beginPath();
//     ctx.arc(P2X + 10, P2Y + 10, 8, 0, Math.PI * 2);
//     ctx.fill();

//     ctx.fillStyle = "black";
//     ctx.beginPath();
//     if (P2Dir === "right") {
//         ctx.arc(P2X + 13, P2Y + 7, 2, 0, Math.PI);
//         ctx.arc(P2X + 13, P2Y + 13, 2, 0, Math.PI);
//     } else if (P2Dir === "left") {
//         ctx.arc(P2X + 7, P2Y + 7, 2, 0, Math.PI);
//         ctx.arc(P2X + 7, P2Y + 13, 2, 0, Math.PI);
//     } else if (P2Dir === "up") {
//         ctx.arc(P2X + 7, P2Y + 7, 2, 0, Math.PI);
//         ctx.arc(P2X + 13, P2Y + 7, 2, 0, Math.PI);
//     } else if (P2Dir === "down") {
//         ctx.arc(P2X + 7, P2Y + 13, 2, 0, Math.PI);
//         ctx.arc(P2X + 13, P2Y + 13, 2, 0, Math.PI);
//     }
//     ctx.fill();
// }

function showBlurOverlay(message) {
    canvas.style.filter = "blur(6px)";
    let overlay = document.getElementById("canvas-overlay");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "canvas-overlay";
        overlay.style.position = "absolute";
        overlay.style.left = canvas.offsetLeft + "px";
        overlay.style.top = canvas.offsetTop + "px";
        overlay.style.width = canvas.width + "px";
        overlay.style.height = canvas.height + "px";
        overlay.style.display = "flex";
        overlay.style.flexDirection = "column";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.zIndex = 10;
        overlay.style.background = "rgba(0,0,0,0.3)";
        document.body.appendChild(overlay);
    }
    overlay.innerHTML = `<h1 style='color:white; font-size:2.5em; text-shadow:2px 2px 8px black;'>${message}</h1>`;
    overlay.style.visibility = "visible";
    document.querySelector(".Start").style.visibility = "visible";
}

function hideBlurOverlay() {
    canvas.style.filter = "none";
    let overlay = document.getElementById("canvas-overlay");
    if (overlay) overlay.style.visibility = "hidden";
    document.querySelector(".Start").style.visibility = "hidden";
}

function resetGame(){
    P1X = 0;
    P1Y = 0;
    P2X = 500;
    P2Y = 0;
    P1Player = [{x: P1X, y: P1Y}];
    P2Player = [{x: P2X, y: P2Y}];
    p1Score.textContent = 0;
    p2Score.textContent = 0;
    stopInterval();
}

function drawSnake(snakeArr, color) {
    ctx.fillStyle = color;
    for (let i = 0; i < snakeArr.length; i++) {
        ctx.beginPath();
        ctx.arc(snakeArr[i].x + 10, snakeArr[i].y + 10, 8, 0, Math.PI * 2);
        ctx.fill();
    }
}

function updateScores() {
    p1Score.textContent = P1Player.length - 1;
    p2Score.textContent = P2Player.length - 1;
    if (P1Player.length - 1 >= 20) {
        stopInterval();
        setTimeout(() => { drawSnake(P1Player, "white"); }, 100);
        setTimeout(() => { drawSnake(P1Player, "black"); }, 300);
        setTimeout(() => { drawSnake(P1Player, "white"); }, 500);
        setTimeout(() => { drawSnake(P1Player, "black"); }, 700);
        setTimeout(() => {
            showBlurOverlay("P1 WIN<br>Press to Play Again");
            document.querySelector(".Start").style.visibility = "visible";
            winner = "P1"; 
         }, 1000);
    }
    else if (P2Player.length - 1 >= 20) {
        stopInterval();
        setTimeout(() => { drawSnake(P2Player, "white"); }, 100);
        setTimeout(() => { drawSnake(P2Player, "black"); }, 300);
        setTimeout(() => { drawSnake(P2Player, "white"); }, 500);
        setTimeout(() => { drawSnake(P2Player, "black"); }, 700);
        setTimeout(() => {
            showBlurOverlay("P2 WIN<br>Press to Play Again");
            document.querySelector(".Start").style.visibility = "visible";
            winner = "P2";
         }, 1000);
    }
}

function gameLoop(){
    // P1 이동
    let newP1 = {x: P1Player[0].x, y: P1Player[0].y};
    if (P1Dir === "up") newP1.y -= 20;
    else if (P1Dir === "down") newP1.y += 20;
    else if (P1Dir === "left") newP1.x -= 20;
    else if (P1Dir === "right") newP1.x += 20;
    if (
        newP1.x < 0 || newP1.x >= canvas.width / 2 ||
        newP1.y < 0 || newP1.y >= canvas.height
    ) {
        // 벽에 닿으면 이동하지 않음
    } else {
        P1Player.unshift(newP1); // 머리 추가
        if (newP1.x === appleP1.x && newP1.y === appleP1.y) {
            drawNewAppleP1();
        } else {
            P1Player.pop();
        }
    }

    // P2 이동
    let newP2 = {x: P2Player[0].x, y: P2Player[0].y};
    if (P2Dir === "up") newP2.y -= 20;
    else if (P2Dir === "down") newP2.y += 20;
    else if (P2Dir === "left") newP2.x -= 20;
    else if (P2Dir === "right") newP2.x += 20;
    if (
        newP2.x < 500 || newP2.x >= canvas.width ||
        newP2.y < 0 || newP2.y >= canvas.height
    ) {
        // 벽에 닿으면 이동하지 않음
    } else {
        P2Player.unshift(newP2);
        if (newP2.x === appleP2.x && newP2.y === appleP2.y) {
            drawNewAppleP2();
        } else {
            P2Player.pop();
        }
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSquares();
    drawMiddleLine();
    drawSnake(P1Player, "green");
    drawSnake(P2Player, "blue");
    drawAppleAgain1();
    drawAppleAgain2();
    updateScores();
}



document.addEventListener("keydown", handleInput);

function handleInput(e){
    if (e.key === "ArrowUp") P2Dir = "up";
    else if (e.key === "ArrowDown") P2Dir = "down";
    else if (e.key === "ArrowLeft") P2Dir = "left";
    else if (e.key === "ArrowRight") P2Dir = "right";

    if (e.key === "w") P1Dir = "up";
    else if (e.key === "s") P1Dir = "down";
    else if (e.key === "a") P1Dir = "left";
    else if (e.key === "d") P1Dir = "right";
}

function randomPosition(){
  return Math.floor(Math.random() * 25) * 20;
}

function stopInterval() {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

function drawMiddleLine() {
  ctx.strokeStyle = "white";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke(); 
}

function drawSquares(){
    ctx.strokeStyle = "grey";
    ctx.lineWidth = 1;
    for(let i = 0; i < canvas.width; i += 20){
        for(let j = 0; j < canvas.height; j += 20){
            ctx.strokeRect(i, j, 20, 20);
        }
    }
    ctx.stroke();
}


function drawNewAppleP1() {
    let x = randomPosition();
    let y = randomPosition();

    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(x + 10, y + 10, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "green";
    ctx.beginPath();
    ctx.arc(x + 14, y + 4, 2, 0, Math.PI);
    ctx.fill();

    appleP1.x = x;
    appleP1.y = y;
}


function drawNewAppleP2() {
    let x = randomPosition() + 500;
    let y = randomPosition();

    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(x + 10, y + 10, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "green";
    ctx.beginPath();
    ctx.arc(x + 14, y + 4, 2, 0, Math.PI);
    ctx.fill();

    appleP2.x = x;
    appleP2.y = y;
}

function drawAppleAgain1() {
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(appleP1.x + 10, appleP1.y + 10, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "green";
    ctx.beginPath();
    ctx.arc(appleP1.x + 14, appleP1.y + 4, 2, 0, Math.PI);
    ctx.fill();
}
function drawAppleAgain2(){
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(appleP2.x + 10, appleP2.y + 10, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "green";
    ctx.beginPath();
    ctx.arc(appleP2.x + 14, appleP2.y + 4, 2, 0, Math.PI);
    ctx.fill();
}

document.querySelector(".Start").addEventListener("click", ()=>{
if (!isGameRunning) {
        hideBlurOverlay();
        isGameRunning = true;
        initGame();
    } else if (winner) {
        hideBlurOverlay();
        winner = null;
        initGame();
    }
});

function initGame(){
    resetGame();
    drawSquares();
    drawMiddleLine();
    drawNewAppleP1();
    drawNewAppleP2();
    drawSnake(P1Player, "green");
    drawSnake(P2Player, "blue");
    updateScores();
    intervalId = setInterval(gameLoop, 100);
}

showBlurOverlay("Snake Game<br>Press to Start");
document.querySelector(".Start").style.visibility = "visible";