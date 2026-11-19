import { useEffect, useRef } from 'react';

// This page is styled with inline styles (style objects), not the shared stylesheet.
const styles = {
  page: {
    width: '100%',
    maxWidth: 820,
    margin: '0 auto',
    padding: '28px 16px 60px',
    boxSizing: 'border-box',
    color: '#33403A',
  },
  title: {
    fontFamily: "'Comic Sans MS', 'Baloo 2', 'Trebuchet MS', sans-serif",
    fontSize: '2.4rem',
    letterSpacing: '0.5px',
    color: '#5B8C5E',
    margin: '0 0 4px 0',
    textShadow: '2px 2px 0 #ffffff',
  },
  subtitle: { margin: '0 0 18px 0', fontSize: '1rem', color: '#4d5a52' },
  frame: {
    position: 'relative',
    width: '100%',
    borderRadius: 18,
    overflow: 'hidden',
    boxShadow: '0 6px 0 #c9dfc0, 0 8px 18px rgba(0,0,0,0.12)',
    border: '3px solid #5B8C5E',
    background: '#CFEFD8',
  },
  canvas: {
    display: 'block',
    width: '100%',
    height: 'auto',
    background: 'linear-gradient(#CFEFD8 0%, #CFEFD8 78%, #A9C98F 78%, #A9C98F 100%)',
    touchAction: 'none',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    pointerEvents: 'none',
  },
  overlayText: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#33403A',
    background: 'rgba(255,255,255,0.85)',
    padding: '14px 22px',
    borderRadius: 12,
    display: 'none',
  },
  scoreRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    fontSize: '1.05rem',
    fontWeight: 'bold',
    color: '#3d6b40',
  },
  help: { margin: '16px 0 0 0', fontSize: '0.9rem', color: '#5c6b62', textAlign: 'center' },
};

export default function SnailDash() {
  const canvasRef = useRef(null);
  const scoreRef = useRef(null);
  const bestRef = useRef(null);
  const overlayRef = useRef(null);

  // The game loop runs outside React: it draws straight onto the canvas every frame
  // and updates the score text directly, so React doesn't re-render 60 times a second.
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const scoreEl = scoreRef.current;
    const bestEl = bestRef.current;
    const overlayText = overlayRef.current;

    const W = canvas.width;
    const H = canvas.height;
    const GROUND_Y = H * 0.78;
    const GRAVITY = 0.7;
    const JUMP_VELOCITY = -12.5;

    const snail = { x: 70, y: GROUND_Y, w: 54, h: 34, vy: 0, jumping: false };
    let best = 0;
    let obstacles = [];
    let speed = 6;
    let frame = 0;
    let score = 0;
    let running = true;
    let nextObstacleIn = 60;
    let rafId = null;

    function resetGame() {
      snail.y = GROUND_Y;
      snail.vy = 0;
      snail.jumping = false;
      obstacles = [];
      speed = 6;
      frame = 0;
      score = 0;
      running = true;
      nextObstacleIn = 60;
      overlayText.style.display = 'none';
      loop();
    }

    function jump() {
      if (!running) { resetGame(); return; }
      if (!snail.jumping) {
        snail.vy = JUMP_VELOCITY;
        snail.jumping = true;
      }
    }

    function onKeyDown(e) {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    }
    function onTouch(e) {
      e.preventDefault();
      jump();
    }

    function spawnObstacle() {
      const isTall = Math.random() < 0.35;
      const width = isTall ? 22 : 30 + Math.random() * 14;
      const height = isTall ? 40 : 22 + Math.random() * 10;
      obstacles.push({ x: W + 10, y: GROUND_Y + snail.h - height, w: width, h: height });
    }

    function drawSnail(x, y, w, h) {
      ctx.save();
      ctx.translate(x, y);

      // shell
      ctx.beginPath();
      ctx.fillStyle = '#C97A3D';
      ctx.ellipse(w * 0.35, h * 0.1, w * 0.32, h * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#8f5323';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w * 0.35, h * 0.1, w * 0.16, 0, Math.PI * 2);
      ctx.stroke();

      // body
      ctx.beginPath();
      ctx.fillStyle = '#7CAE7A';
      ctx.moveTo(0, h);
      ctx.quadraticCurveTo(0, h * 0.55, w * 0.18, h * 0.5);
      ctx.quadraticCurveTo(w * 0.55, h * 0.35, w * 0.62, h * 0.62);
      ctx.quadraticCurveTo(w * 0.68, h * 0.85, w * 0.95, h * 0.9);
      ctx.quadraticCurveTo(w, h * 0.95, w * 0.9, h);
      ctx.closePath();
      ctx.fill();

      // eye stalks
      ctx.strokeStyle = '#5B8C5E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w * 0.62, h * 0.55);
      ctx.lineTo(w * 0.58, h * 0.28);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.74, h * 0.58);
      ctx.lineTo(w * 0.78, h * 0.3);
      ctx.stroke();
      ctx.fillStyle = '#33403A';
      ctx.beginPath();
      ctx.arc(w * 0.58, h * 0.26, 3, 0, Math.PI * 2);
      ctx.arc(w * 0.78, h * 0.28, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawObstacle(o) {
      ctx.fillStyle = '#6E6259';
      ctx.beginPath();
      ctx.moveTo(o.x, o.y + o.h);
      ctx.lineTo(o.x + o.w * 0.15, o.y + o.h * 0.2);
      ctx.lineTo(o.x + o.w * 0.5, o.y);
      ctx.lineTo(o.x + o.w * 0.85, o.y + o.h * 0.25);
      ctx.lineTo(o.x + o.w, o.y + o.h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#4d443c';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    function update() {
      frame++;
      score += 0.12;
      speed = 6 + score * 0.015;

      // snail physics
      snail.vy += GRAVITY;
      snail.y += snail.vy;
      if (snail.y > GROUND_Y) {
        snail.y = GROUND_Y;
        snail.vy = 0;
        snail.jumping = false;
      }

      // obstacles
      nextObstacleIn--;
      if (nextObstacleIn <= 0) {
        spawnObstacle();
        nextObstacleIn = Math.max(35, 55 + Math.random() * 55 - speed * 2);
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        obstacles[i].x -= speed;
        if (obstacles[i].x + obstacles[i].w < 0) {
          obstacles.splice(i, 1);
          continue;
        }
        // collision (small inset for fairness); snail.y is the TOP of the sprite
        const sx = snail.x + 6, sy = snail.y + 6, sw = snail.w - 12, sh = snail.h - 10;
        const o = obstacles[i];
        if (sx < o.x + o.w - 4 && sx + sw > o.x + 4 && sy < o.y + o.h && sy + sh > o.y) {
          running = false;
          best = Math.max(best, Math.floor(score));
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // background clouds
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      for (let i = 0; i < 3; i++) {
        const cx = ((frame * 0.5 + i * 260) % (W + 80)) - 40;
        ctx.beginPath();
        ctx.ellipse(cx, 40 + i * 20, 26, 12, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 20, 36 + i * 20, 18, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // ground line detail
      ctx.strokeStyle = '#8FAE7A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = -((frame * speed) % 40); x < W; x += 40) {
        ctx.moveTo(x, GROUND_Y + snail.h + 2);
        ctx.lineTo(x + 18, GROUND_Y + snail.h + 2);
      }
      ctx.stroke();

      obstacles.forEach(drawObstacle);
      drawSnail(snail.x, snail.y, snail.w, snail.h);

      scoreEl.textContent = 'Score: ' + Math.floor(score);
      bestEl.textContent = 'Best: ' + best;
    }

    function loop() {
      if (!running) {
        draw();
        overlayText.textContent = 'Ouch! Score ' + Math.floor(score) + ' — click or press Space to try again';
        overlayText.style.display = 'block';
        return;
      }
      update();
      draw();
      rafId = requestAnimationFrame(loop);
    }

    document.addEventListener('keydown', onKeyDown);
    canvas.addEventListener('mousedown', jump);
    canvas.addEventListener('touchstart', onTouch, { passive: false });
    loop();

    // Clean up when leaving the page so the game stops running in the background
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', onKeyDown);
      canvas.removeEventListener('mousedown', jump);
      canvas.removeEventListener('touchstart', onTouch);
    };
  }, []);

  return (
    <main style={styles.page}>
      <h1 style={styles.title}>🐌 Snail Dash</h1>
      <p style={styles.subtitle}>Hop over the rocks. The garden only gets faster from here.</p>

      <div style={styles.frame}>
        <canvas ref={canvasRef} width={800} height={260} style={styles.canvas} />
        <div style={styles.overlay}>
          <div ref={overlayRef} style={styles.overlayText} />
        </div>
      </div>

      <div style={styles.scoreRow}>
        <span ref={scoreRef}>Score: 0</span>
        <span ref={bestRef}>Best: 0</span>
      </div>

      <p style={styles.help}>
        Press <strong>Space</strong> or <strong>↑</strong> to jump &nbsp;•&nbsp; click the game or press Space to
        restart after a crash
      </p>
    </main>
  );
}
