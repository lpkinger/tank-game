const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 600;

// Tank object
const tank = {
    x: 50,
    y: 50,
    width: 40,
    height: 40,
    color: 'green',
    speed: 5,
    isMoving: false,
    direction: 'right',
    bullets: [],
};

// Draw tank
function drawTank() {
    ctx.fillStyle = tank.color;
    ctx.fillRect(tank.x, tank.y, tank.width, tank.height);
    ctx.fillStyle = 'gray';

    // Draw tank barrel based on direction
    switch (tank.direction) {
        case 'up':
            ctx.fillRect(tank.x + 15, tank.y - 20, 10, 20);
            break;
        case 'down':
            ctx.fillRect(tank.x + 15, tank.y + tank.height, 10, 20);
            break;
        case 'left':
            ctx.fillRect(tank.x - 20, tank.y + 15, 20, 10);
            break;
        case 'right':
            ctx.fillRect(tank.x + tank.width, tank.y + 15, 20, 10);
            break;
    }
}

// Draw bullets
function drawBullets() {
    ctx.fillStyle = 'red';
    tank.bullets.forEach(bullet => {
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    });
}

// Update bullets
function updateBullets() {
    tank.bullets.forEach((bullet, index) => {
        switch (bullet.direction) {
            case 'up':
                bullet.y -= bullet.speed;
                break;
            case 'down':
                bullet.y += bullet.speed;
                break;
            case 'left':
                bullet.x -= bullet.speed;
                break;
            case 'right':
                bullet.x += bullet.speed;
                break;
        }

        // Remove bullets that are out of bounds
        if (
            bullet.x < 0 || bullet.x > canvas.width ||
            bullet.y < 0 || bullet.y > canvas.height
        ) {
            tank.bullets.splice(index, 1);
        }
    });
}

// Handle keyboard input
const keys = {};
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;

    if (e.key === ' ') {
        // Fire a bullet
        tank.bullets.push({
            x: tank.direction === 'left' ? tank.x - 10 :
               tank.direction === 'right' ? tank.x + tank.width :
               tank.x + 15,
            y: tank.direction === 'up' ? tank.y - 10 :
               tank.direction === 'down' ? tank.y + tank.height :
               tank.y + 15,
            width: 5,
            height: 5,
            speed: 7,
            direction: tank.direction
        });
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Game loop
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Movement logic
    if (keys['ArrowUp'] || keys['w']) {
        tank.y -= tank.speed;
        tank.direction = 'up';
    }
    if (keys['ArrowDown'] || keys['s']) {
        tank.y += tank.speed;
        tank.direction = 'down';
    }
    if (keys['ArrowLeft'] || keys['a']) {
        tank.x -= tank.speed;
        tank.direction = 'left';
    }
    if (keys['ArrowRight'] || keys['d']) {
        tank.x += tank.speed;
        tank.direction = 'right';
    }

    // Boundary check
    tank.x = Math.max(0, Math.min(canvas.width - tank.width, tank.x));
    tank.y = Math.max(0, Math.min(canvas.height - tank.height, tank.y));

    drawTank();
    updateBullets();
    drawBullets();

    requestAnimationFrame(gameLoop);
}

gameLoop();