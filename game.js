const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const highScoreElement = document.getElementById("highScore");

const gameOverElement = document.getElementById("gameOver");
const finalScoreElement = document.getElementById("finalScore");


// ========================================
// PENGATURAN GAME
// ========================================

const gridSize = 20;

const tileCount = canvas.width / gridSize;

let snake;

let food;

let direction;

let nextDirection;

let score = 0;

let highScore =
    Number(localStorage.getItem("snakeHighScore")) || 0;

let gameRunning = true;

let gameSpeed = 100;


// ========================================
// MULAI GAME
// ========================================

function startGame() {

    snake = [
        {
            x: 10,
            y: 10
        },

        {
            x: 9,
            y: 10
        },

        {
            x: 8,
            y: 10
        }
    ];

    direction = {
        x: 1,
        y: 0
    };

    nextDirection = {
        x: 1,
        y: 0
    };

    score = 0;

    gameRunning = true;

    gameOverElement.style.display = "none";

    updateScore();

    createFood();
}


// ========================================
// MEMBUAT MAKANAN
// ========================================

function createFood() {

    let validPosition = false;

    while (!validPosition) {

        food = {
            x: Math.floor(Math.random() * tileCount),

            y: Math.floor(Math.random() * tileCount)
        };

        validPosition =
            !snake.some(
                segment =>
                    segment.x === food.x &&
                    segment.y === food.y
            );
    }
}


// ========================================
// UPDATE SCORE
// ========================================

function updateScore() {

    scoreElement.textContent = score;

    highScoreElement.textContent = highScore;
}


// ========================================
// MENGGAMBAR GAME
// ========================================

function drawGame() {

    // Background

    ctx.fillStyle = "#111";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // Grid

    drawGrid();


    // Makanan

    drawFood();


    // Ular

    drawSnake();
}


// ========================================
// GRID
// ========================================

function drawGrid() {

    ctx.strokeStyle = "#1c1c1c";

    ctx.lineWidth = 1;

    for (let x = 0; x <= canvas.width; x += gridSize) {

        ctx.beginPath();

        ctx.moveTo(x, 0);

        ctx.lineTo(x, canvas.height);

        ctx.stroke();
    }


    for (let y = 0; y <= canvas.height; y += gridSize) {

        ctx.beginPath();

        ctx.moveTo(0, y);

        ctx.lineTo(canvas.width, y);

        ctx.stroke();
    }
}


// ========================================
// GAMBAR ULAR
// ========================================

function drawSnake() {

    snake.forEach((segment, index) => {

        if (index === 0) {

            // Kepala

            ctx.fillStyle = "#7cff7c";

        } else {

            // Badan

            ctx.fillStyle = "#2ecc71";
        }


        ctx.fillRect(
            segment.x * gridSize + 1,
            segment.y * gridSize + 1,
            gridSize - 2,
            gridSize - 2
        );


        // Mata

        if (index === 0) {

            ctx.fillStyle = "black";

            const eyeSize = 3;

            ctx.fillRect(
                segment.x * gridSize + 5,
                segment.y * gridSize + 5,
                eyeSize,
                eyeSize
            );

            ctx.fillRect(
                segment.x * gridSize + 12,
                segment.y * gridSize + 5,
                eyeSize,
                eyeSize
            );
        }
    });
}


// ========================================
// GAMBAR MAKANAN
// ========================================

function drawFood() {

    ctx.fillStyle = "#ff3333";

    ctx.beginPath();

    ctx.arc(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        gridSize / 2 - 2,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // Batang apel

    ctx.fillStyle = "#8b4513";

    ctx.fillRect(
        food.x * gridSize + 9,
        food.y * gridSize + 1,
        3,
        5
    );
}


// ========================================
// UPDATE GAME
// ========================================

function updateGame() {

    if (!gameRunning) {
        return;
    }


    direction = nextDirection;


    const head = {
        x: snake[0].x + direction.x,

        y: snake[0].y + direction.y
    };


    // ====================================
    // TABRAK DINDING
    // ====================================

    if (
        head.x < 0 ||
        head.x >= tileCount ||
        head.y < 0 ||
        head.y >= tileCount
    ) {

        endGame();

        return;
    }


    // ====================================
    // TABRAK BADAN
    // ====================================

    const hitSelf = snake.some(
        segment =>
            segment.x === head.x &&
            segment.y === head.y
    );


    if (hitSelf) {

        endGame();

        return;
    }


    // Masukkan kepala baru

    snake.unshift(head);


    // ====================================
    // MAKAN MAKANAN
    // ====================================

    if (
        head.x === food.x &&
        head.y === food.y
    ) {

        score++;

        if (score > highScore) {

            highScore = score;

            localStorage.setItem(
                "snakeHighScore",
                highScore
            );
        }

        updateScore();

        createFood();

    } else {

        // Hapus ekor

        snake.pop();
    }
}


// ========================================
// GAME OVER
// ========================================

function endGame() {

    gameRunning = false;

    finalScoreElement.textContent = score;

    gameOverElement.style.display = "block";
}


// ========================================
// RESTART
// ========================================

function restartGame() {

    startGame();
}


// ========================================
// KEYBOARD
// ========================================

document.addEventListener(
    "keydown",
    function(event) {

        const key = event.key.toLowerCase();


        // ATAS

        if (
            key === "w" ||
            key === "arrowup"
        ) {

            changeDirection("up");
        }


        // BAWAH

        else if (
            key === "s" ||
            key === "arrowdown"
        ) {

            changeDirection("down");
        }


        // KIRI

        else if (
            key === "a" ||
            key === "arrowleft"
        ) {

            changeDirection("left");
        }


        // KANAN

        else if (
            key === "d" ||
            key === "arrowright"
        ) {

            changeDirection("right");
        }
    }
);


// ========================================
// GANTI ARAH
// ========================================

function changeDirection(newDirection) {

    if (!gameRunning) {
        return;
    }


    if (newDirection === "up") {

        if (direction.y !== 1) {

            nextDirection = {
                x: 0,
                y: -1
            };
        }
    }


    else if (newDirection === "down") {

        if (direction.y !== -1) {

            nextDirection = {
                x: 0,
                y: 1
            };
        }
    }


    else if (newDirection === "left") {

        if (direction.x !== 1) {

            nextDirection = {
                x: -1,
                y: 0
            };
        }
    }


    else if (newDirection === "right") {

        if (direction.x !== -1) {

            nextDirection = {
                x: 1,
                y: 0
            };
        }
    }
}


// ========================================
// GAME LOOP
// ========================================

function gameLoop() {

    updateGame();

    drawGame();
}


// Jalankan game

startGame();

setInterval(
    gameLoop,
    gameSpeed
);