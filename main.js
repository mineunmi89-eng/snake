const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");
const gameOverScreen = document.getElementById("gameOver");

const box = 20;
let snake = [{ x: 200, y: 200 }];
let direction = "RIGHT";

let score = 0;
let speed = 150;
let game;

// 사과 위치
let apple = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box,
};

// 키 입력
document.addEventListener("keydown", changeDirection);

function changeDirection(e) {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}

// 자기 몸 충돌 검사
function collision(head, body) {
  return body.some(segment => segment.x === head.x && segment.y === head.y);
}

// 게임 종료
function endGame() {
  clearInterval(game);
  gameOverScreen.classList.remove("hidden");
}

// 메인 게임 루프
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 사과
  ctx.fillStyle = "#ff7070";
  ctx.fillRect(apple.x, apple.y, box, box);

  // 뱀
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#5aff5a" : "#aaffaa";
    ctx.fillRect(part.x, part.y, box, box);
  });

  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "UP") headY -= box;
  if (direction === "DOWN") headY += box;
  if (direction === "LEFT") headX -= box;
  if (direction === "RIGHT") headX += box;

  // 벽 또는 자기 몸 충돌
  if (
    headX < 0 || headY < 0 ||
    headX >= canvas.width || headY >= canvas.height ||
    collision({ x: headX, y: headY }, snake)
  ) {
    endGame();
    return;
  }

  const newHead = { x: headX, y: headY };

  // 사과 먹기
  if (headX === apple.x && headY === apple.y) {
    score += 10;
    scoreText.textContent = score;

    // 속도 증가
    if (speed > 60) speed -= 5;
    clearInterval(game);
    game = setInterval(draw, speed);

    apple = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box,
    };
  } else {
    snake.pop();
  }

  snake.unshift(newHead);
}

// 게임 시작
game = setInterval(draw, speed);
