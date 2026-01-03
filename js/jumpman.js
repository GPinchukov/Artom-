// JUMP MAN GAME LOGIC
let jumpCanvas, jCtx;
let playerImg = new Image();
playerImg.src = 'img/jumpman.png';
let cactusImg = new Image();
cactusImg.src = 'img/cactus.png';

let player = { x: 50, y: 0, w: 40, h: 60, dy: 0, jumpForce: 12, grounded: false }; // Base dimensions
let cacti = [];
let jFrameCount = 0;
let jScore = 0;
let jGameRunning = false;
let jAnimationId;
let gameSpeed = 5;
let nextSpawnFrame = 0;

const GRAVITY = 0.6;
const GROUND_HEIGHT = 20;

// Debug
let jumpMode = 'normal'; // 'normal' or 'hard'

function setJumpMode(mode) {
    jumpMode = mode;
}

function startJumpGame() {
    jumpCanvas = document.getElementById('jumpCanvas');
    if (!jumpCanvas) return;
    jCtx = jumpCanvas.getContext('2d');

    // Reset State
    player = { x: 50, y: jumpCanvas.height - GROUND_HEIGHT - 60, w: 40, h: 60, dy: 0, jumpForce: 13, grounded: true };
    cacti = [];
    jScore = 0;
    jFrameCount = 0;
    jGameRunning = true;
    nextSpawnFrame = 50; // Delay first spawn slightly
    // Hard mode starts FASTER creates CHAOS
    gameSpeed = jumpMode === 'hard' ? 10 : 6;

    document.getElementById('jump-start-screen').style.display = 'none';
    document.getElementById('jump-overlay').style.display = 'none';
    document.getElementById('jump-prize-container').style.display = 'none';

    // Hide jumpscare just in case
    let scare = document.getElementById('cactus-jumpscare');
    if (scare) {
        scare.style.display = 'none';
        scare.style.bottom = '-200px';
    }

    if (jAnimationId) cancelAnimationFrame(jAnimationId);
    jumpLoop();
}

function jumpLoop() {
    if (!jGameRunning) return;

    jCtx.clearRect(0, 0, jumpCanvas.width, jumpCanvas.height);

    // Draw Sky
    jCtx.fillStyle = '#fff';
    jCtx.fillRect(0, 0, jumpCanvas.width, jumpCanvas.height);

    // Draw Ground Line
    jCtx.strokeStyle = '#000';
    jCtx.lineWidth = 3;
    jCtx.beginPath();
    jCtx.moveTo(0, jumpCanvas.height - GROUND_HEIGHT);
    jCtx.lineTo(jumpCanvas.width, jumpCanvas.height - GROUND_HEIGHT);
    jCtx.stroke();

    // Player Physics
    if (!player.grounded) {
        player.dy += GRAVITY;
        player.y += player.dy;
    }

    // Ground Collision
    if (player.y + player.h >= jumpCanvas.height - GROUND_HEIGHT) {
        player.y = jumpCanvas.height - GROUND_HEIGHT - player.h;
        player.dy = 0;
        player.grounded = true;
    } else {
        player.grounded = false;
    }

    // Draw Player - PRESERVE ASPECT RATIO
    if (playerImg.complete) {
        let aspect = playerImg.width / playerImg.height;
        let drawW = player.h * aspect;
        jCtx.drawImage(playerImg, player.x, player.y, drawW, player.h);
    }

    // Spawn Cacti
    if (jFrameCount >= nextSpawnFrame) {
        let aspect = cactusImg.complete ? (cactusImg.width / cactusImg.height) : 0.6;
        let cH = 50;
        let cW = cH * aspect;

        cacti.push({
            x: jumpCanvas.width,
            y: jumpCanvas.height - GROUND_HEIGHT - cH,
            w: cW,
            h: cH,
            passed: false
        });

        // Calculate next spawn
        if (jumpMode === 'hard') {
            let minGap = 45;
            let randomness = Math.floor(Math.random() * 50);
            nextSpawnFrame = jFrameCount + minGap + randomness;
        } else {
            nextSpawnFrame = jFrameCount + 100;
        }
    }

    // Manage Cacti
    for (let i = cacti.length - 1; i >= 0; i--) {
        let c = cacti[i];
        c.x -= gameSpeed;

        // Draw Cactus - PRESERVE ASPECT RATIO
        if (cactusImg.complete) {
            jCtx.drawImage(cactusImg, c.x, c.y, c.w, c.h);
        }

        // Collision
        let pPad = 5;
        let cPad = 5;
        if (
            player.x + player.w - pPad > c.x + cPad &&
            player.x + pPad < c.x + c.w - cPad &&
            player.y + player.h - pPad > c.y + cPad &&
            player.y + pPad < c.y + c.h - cPad
        ) {
            jumpGameOver();
        }

        // Score
        if (!c.passed && c.x + c.w < player.x) {
            c.passed = true;
            jScore++;
            if (jumpMode === 'hard') {
                gameSpeed += 0.8;
            } else {
                if (jScore % 5 === 0) gameSpeed += 0.5;
            }
        }

        // Remove offscreen
        if (c.x + c.w < 0) {
            cacti.splice(i, 1);
        }
    }

    // Draw Score
    jCtx.fillStyle = "#000";
    jCtx.font = "20px 'Fredoka One', cursive";
    let scoreLabel = window.getText ? window.getText('score') : "Score";
    jCtx.fillText(scoreLabel + ": " + jScore, jumpCanvas.width - 150, 40);

    jFrameCount++;
    jAnimationId = requestAnimationFrame(jumpLoop);
}

function jumpGameOver() {
    jGameRunning = false;
    document.getElementById('jump-overlay').style.display = 'flex';
    let scoreLabel = window.getText ? window.getText('score') : "Score";
    document.getElementById('jump-score-result').innerHTML = `<span data-i18n="score">${scoreLabel}</span>: ${jScore}`;

    if (jScore >= 27) {
        document.getElementById('jump-status').textContent = window.getText ? window.getText('you_win') : "WINNER!";
        document.getElementById('jump-status').setAttribute('data-i18n', 'you_win');
        document.getElementById('jump-status').style.color = "#ffaa00";
        document.getElementById('jump-prize-container').style.display = 'flex';
        let letter = jumpMode === 'hard' ? '2' : 'J';
        document.getElementById('jump-victory-letter').textContent = letter;
    } else {
        document.getElementById('jump-status').textContent = window.getText ? window.getText('game_over') : "GAME OVER";
        document.getElementById('jump-status').setAttribute('data-i18n', 'game_over');
        document.getElementById('jump-status').style.color = "#ff0000";
        document.getElementById('jump-prize-container').style.display = 'none';

        // JUMPSCARE
        let scare = document.getElementById('cactus-jumpscare');
        if (scare) {
            scare.style.display = 'block';
            void scare.offsetWidth;
            scare.style.bottom = '0px';
        }
    }
}

function resetJumpMenu() {
    jGameRunning = false;
    document.getElementById('jump-overlay').style.display = 'none';
    document.getElementById('jump-start-screen').style.display = 'flex';
    setJumpMode('normal');
    let scare = document.getElementById('cactus-jumpscare');
    if (scare) {
        scare.style.display = 'none';
        scare.style.bottom = '-200px';
    }
}

// Controls
window.addEventListener('keydown', (e) => {
    if ((e.code === 'Space' || e.code === 'ArrowUp') && jGameRunning) {
        if (player.grounded) {
            player.dy = -player.jumpForce;
            player.grounded = false;
        }
        e.preventDefault();
    }
});

document.addEventListener('mousedown', (e) => {
    if (e.target.id === 'jumpCanvas' && jGameRunning && player.grounded) {
        player.dy = -player.jumpForce;
        player.grounded = false;
    }
});

document.addEventListener('touchstart', (e) => {
    if (e.target.id === 'jumpCanvas' && jGameRunning) {
        if (player.grounded) {
            player.dy = -player.jumpForce;
            player.grounded = false;
        }
        if (e.cancelable) e.preventDefault();
    }
}, { passive: false });
