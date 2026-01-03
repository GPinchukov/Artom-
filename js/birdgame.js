// BIRD GAME LOGIC v5.0 (Restored & Mobile-Tuned)
let birdCanvas, ctx;
let birdImg = new Image();
birdImg.src = 'img/bird.png';
let pipeImg = new Image();
pipeImg.src = 'img/truba.png';

let bird = { x: 50, y: 150, w: 40, h: 30, gravity: 0.45, lift: -7.5, velocity: 0 };
let pipes = [];
let frameCount = 0;
let score = 0;
let gameRunning = false;
let animationId;

let birdMode = 'normal';

function setBirdMode(mode) {
    birdMode = mode;
}

function startBirdGame() {
    birdCanvas = document.getElementById('birdCanvas');
    if (!birdCanvas) return;
    ctx = birdCanvas.getContext('2d');

    // Reset game state - More forgiving physics ("new amplitude")
    bird = { x: 50, y: 150, w: 45, h: 35, gravity: 0.45, lift: -7.5, velocity: 0 };
    pipes = [];
    score = 0;
    frameCount = 0;
    gameRunning = true;

    document.getElementById('game-start-screen').style.display = 'none';
    document.getElementById('game-overlay').style.display = 'none';
    document.getElementById('bird-prize-container').style.display = 'none';

    if (animationId) cancelAnimationFrame(animationId);
    gameLoop();
}

function gameLoop() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, birdCanvas.width, birdCanvas.height);

    // Background
    ctx.fillStyle = birdMode === 'hard' ? '#aa3333' : '#70c5ce';
    ctx.fillRect(0, 0, birdCanvas.width, birdCanvas.height);

    // Bird physics
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    // Draw bird
    if (birdImg.complete) {
        let aspect = birdImg.width / birdImg.height;
        let drawW = bird.h * aspect;
        ctx.drawImage(birdImg, bird.x, bird.y, drawW, bird.h);
        bird.w = drawW;
    }

    // Pipes generation
    let currentGap = birdMode === 'hard' ? 135 : 160;

    // Move and draw pipes
    let baseSpeed = 3;
    let pipeSpeed = baseSpeed + (birdMode === 'hard' ? score * 0.25 : 0);

    // Adjust spawn rate proportionally to speed to keep distance consistent
    let spawnRate = Math.round(100 * (baseSpeed / pipeSpeed));
    if (frameCount % Math.max(30, spawnRate) === 0) {
        let pipeWidth = 80;
        let minPipeHeight = 50;
        let maxPipeHeight = birdCanvas.height - currentGap - minPipeHeight;
        let topHeight = Math.floor(Math.random() * (maxPipeHeight - minPipeHeight + 1)) + minPipeHeight;

        pipes.push({
            x: birdCanvas.width,
            top: topHeight,
            bottom: birdCanvas.height - topHeight - currentGap,
            width: pipeWidth,
            passed: false
        });
    }

    // Move and draw pipes
    for (let i = pipes.length - 1; i >= 0; i--) {
        let p = pipes[i];
        p.x -= pipeSpeed;

        // Draw pipes by stretching the image (NO FALLBACK GREEN TILES)
        if (pipeImg.complete) {
            // Top pipe
            ctx.save();
            ctx.translate(p.x + p.width / 2, p.top);
            ctx.scale(1, -1);
            // Height is p.top. Stretch to reach top edge.
            ctx.drawImage(pipeImg, -p.width / 2, 0, p.width, p.top);
            ctx.restore();

            // Bottom pipe
            // Height is p.bottom. Stretch to reach bottom edge.
            ctx.drawImage(pipeImg, p.x, birdCanvas.height - p.bottom, p.width, p.bottom);
        }

        // Collision Logic
        let hitSize = birdMode === 'hard' ? 25 : 15;
        let hitX = bird.x + (bird.w / 2) - (hitSize / 2);
        let hitY = bird.y + (bird.h / 2) - (hitSize / 2);

        if (hitX + hitSize > p.x && hitX < p.x + p.width) {
            if (hitY < p.top || hitY + hitSize > birdCanvas.height - p.bottom) {
                gameOver();
            }
        }

        if (!p.passed && p.x + p.width < bird.x) {
            p.passed = true;
            score++;
        }

        if (p.x + p.width < -100) {
            pipes.splice(i, 1);
        }
    }

    // Floor/Ceiling
    if (bird.y + bird.h > birdCanvas.height || bird.y < 0) {
        gameOver();
    }

    // Draw score
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.font = "bold 35px 'Fredoka One', cursive";
    ctx.textAlign = "center";
    ctx.fillText(score, birdCanvas.width / 2, 60);
    ctx.strokeText(score, birdCanvas.width / 2, 60);

    frameCount++;
    animationId = requestAnimationFrame(gameLoop);
}

function gameOver() {
    gameRunning = false;
    document.getElementById('game-overlay').style.display = 'flex';
    let scoreLabel = window.getText ? window.getText('score') : "Score";
    document.getElementById('game-score-result').innerHTML = `<span data-i18n="score">${scoreLabel}</span>: ${score}`;

    if (score >= 27) {
        document.getElementById('game-status').textContent = "YOU WIN!";
        document.getElementById('bird-prize-container').style.display = 'flex';
        document.getElementById('victory-letter').textContent = birdMode === 'hard' ? 'h' : 'Q';
    } else {
        document.getElementById('game-status').textContent = "GAME OVER";
        document.getElementById('bird-prize-container').style.display = 'none';
    }
}

function resetBirdMenu() {
    gameRunning = false;
    document.getElementById('game-overlay').style.display = 'none';
    document.getElementById('game-start-screen').style.display = 'flex';
    setBirdMode('normal');
}

// Controls
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && gameRunning) {
        bird.velocity = bird.lift;
        e.preventDefault();
    }
});

document.addEventListener('mousedown', (e) => {
    if (e.target.id === 'birdCanvas' && gameRunning) {
        bird.velocity = bird.lift;
    }
});

document.addEventListener('touchstart', (e) => {
    if (e.target.id === 'birdCanvas' && gameRunning) {
        bird.velocity = bird.lift;
        if (e.cancelable) e.preventDefault();
    }
}, { passive: false });
