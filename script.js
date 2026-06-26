const canvas = document.getElementById('pongCanvas');
const ctx = canvas.getContext('2d');
const player1ScoreDisplay = document.getElementById('player1Score');
const player2ScoreDisplay = document.getElementById('player2Score');

// Game objects
const paddleWidth = 10;
const paddleHeight = 80;
const ballSize = 8;

let gameRunning = false;

// Player 1 (Left)
const player1 = {
    x: 10,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    dy: 0,
    speed: 6,
    score: 0,
    keys: {}
};

// Player 2 (Right)
const player2 = {
    x: canvas.width - paddleWidth - 10,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    dy: 0,
    speed: 6,
    score: 0,
    keys: {}
};

// Ball
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    dx: 5,
    dy: 5,
    size: ballSize,
    speed: 5,
    maxSpeed: 8
};

// Keyboard input handling
const keys = {};
window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    
    if (e.key === ' ') {
        gameRunning = !gameRunning;
        e.preventDefault();
    }
    if (e.key.toLowerCase() === 'r') {
        resetGame();
        e.preventDefault();
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Update player positions based on input
function updatePlayers() {
    // Player 1 controls (W and S)
    if (keys['w'] || keys['W']) {
        player1.y = Math.max(0, player1.y - player1.speed);
    }
    if (keys['s'] || keys['S']) {
        player1.y = Math.min(canvas.height - player1.height, player1.y + player1.speed);
    }
    
    // Player 2 controls (Arrow keys)
    if (keys['ArrowUp']) {
        player2.y = Math.max(0, player2.y - player2.speed);
    }
    if (keys['ArrowDown']) {
        player2.y = Math.min(canvas.height - player2.height, player2.y + player2.speed);
    }
}

// Update ball position
function updateBall() {
    ball.x += ball.dx;
    ball.y += ball.dy;
    
    // Ball collision with top and bottom
    if (ball.y - ball.size < 0 || ball.y + ball.size > canvas.height) {
        ball.dy = -ball.dy;
        ball.y = Math.max(ball.size, Math.min(canvas.height - ball.size, ball.y));
    }
    
    // Ball collision with paddles
    if (
        ball.x - ball.size < player1.x + player1.width &&
        ball.y > player1.y &&
        ball.y < player1.y + player1.height
    ) {
        ball.dx = -ball.dx;
        ball.x = player1.x + player1.width + ball.size;
        
        // Add spin based on where ball hits paddle
        const hitPos = (ball.y - (player1.y + player1.height / 2)) / (player1.height / 2);
        ball.dy += hitPos * 3;
        
        // Increase speed
        const speed = Math.sqrt(ball.dx * ball.dx + ball.dy * ball.dy);
        if (speed < ball.maxSpeed) {
            ball.dx *= 1.05;
            ball.dy *= 1.05;
        }
    }
    
    if (
        ball.x + ball.size > player2.x &&
        ball.y > player2.y &&
        ball.y < player2.y + player2.height
    ) {
        ball.dx = -ball.dx;
        ball.x = player2.x - ball.size;
        
        // Add spin based on where ball hits paddle
        const hitPos = (ball.y - (player2.y + player2.height / 2)) / (player2.height / 2);
        ball.dy += hitPos * 3;
        
        // Increase speed
        const speed = Math.sqrt(ball.dx * ball.dx + ball.dy * ball.dy);
        if (speed < ball.maxSpeed) {
            ball.dx *= 1.05;
            ball.dy *= 1.05;
        }
    }
    
    // Ball out of bounds - scoring
    if (ball.x < 0) {
        player2.score++;
        player2ScoreDisplay.textContent = player2.score;
        resetBall();
    }
    if (ball.x > canvas.width) {
        player1.score++;
        player1ScoreDisplay.textContent = player1.score;
        resetBall();
    }
}

// Reset ball to center
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx = (Math.random() > 0.5 ? 1 : -1) * 5;
    ball.dy = (Math.random() - 0.5) * 5;
}

// Reset entire game
function resetGame() {
    player1.score = 0;
    player2.score = 0;
    player1ScoreDisplay.textContent = 0;
    player2ScoreDisplay.textContent = 0;
    player1.y = canvas.height / 2 - paddleHeight / 2;
    player2.y = canvas.height / 2 - paddleHeight / 2;
    resetBall();
    gameRunning = false;
}

// Draw functions
function drawRect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

function drawCircle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
}

function drawCenterLine() {
    ctx.strokeStyle = '#00ff00';
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);
}

function drawGame() {
    // Clear canvas
    drawRect(0, 0, canvas.width, canvas.height, '#000');
    
    // Draw center line
    drawCenterLine();
    
    // Draw paddles
    drawRect(player1.x, player1.y, player1.width, player1.height, '#00ff00');
    drawRect(player2.x, player2.y, player2.width, player2.height, '#00ff00');
    
    // Draw ball
    drawCircle(ball.x, ball.y, ball.size, '#00ff00');
}

// Game loop
function gameLoop() {
    if (gameRunning) {
        updatePlayers();
        updateBall();
    }
    
    drawGame();
    requestAnimationFrame(gameLoop);
}

// Start the game loop
gameLoop();
