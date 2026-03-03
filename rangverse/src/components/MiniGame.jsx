import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import '../styles/splash.scss';

// Canvas size — we'll scale it visually via CSS; logic uses fixed units
const CANVAS_W = 600;
const CANVAS_H = 420;
const BUCKET_W = 70;
const BUCKET_H = 42;
const BALL_R   = 12;
const GAME_DURATION = 30;

const BALL_COLORS = ['#ff2e93','#00bfff','#ffd60a','#06d6a0','#b14cf7','#ff6b35'];

function randomBall() {
  return {
    id: Math.random(),
    x: BALL_R + Math.random() * (CANVAS_W - BALL_R * 2),
    y: -BALL_R,
    color: BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)],
    speed: 2 + Math.random() * 3.5,
    radius: BALL_R + Math.floor(Math.random() * 6),
  };
}

export default function MiniGame() {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    running: false,
    bucketX: CANVAS_W / 2 - BUCKET_W / 2,
    balls: [],
    score: 0,
    timeLeft: GAME_DURATION,
    keys: {},
    spawnTimer: 0,
    raf: null,
    timerInterval: null,
  });
  const [displayScore, setDisplayScore] = useState(0);
  const [displayTime, setDisplayTime]   = useState(GAME_DURATION);
  const [gameState, setGameState]       = useState('idle');

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const s   = stateRef.current;

    // Background
    const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
    grad.addColorStop(0, '#0d1b2a');
    grad.addColorStop(1, '#1b263b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < CANVAS_W; x += 40) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,CANVAS_H); ctx.stroke(); }
    for (let y = 0; y < CANVAS_H; y += 40) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(CANVAS_W,y); ctx.stroke(); }

    // Balls
    s.balls.forEach(b => {
      const g = ctx.createRadialGradient(b.x - b.radius*.3, b.y - b.radius*.3, 1, b.x, b.y, b.radius);
      g.addColorStop(0, 'white');
      g.addColorStop(0.3, b.color);
      g.addColorStop(1, b.color + '88');
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius, 0, Math.PI*2);
      ctx.fillStyle = g;
      ctx.shadowColor = b.color; ctx.shadowBlur = 15;
      ctx.fill(); ctx.shadowBlur = 0;
    });

    // Bucket
    const bx = s.bucketX, by = CANVAS_H - BUCKET_H - 10;
    const bg = ctx.createLinearGradient(bx, by, bx + BUCKET_W, by + BUCKET_H);
    bg.addColorStop(0, '#06d6a0'); bg.addColorStop(1, '#00bfff');
    ctx.fillStyle = bg;
    ctx.shadowColor = '#06d6a0'; ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.moveTo(bx+8, by); ctx.lineTo(bx+BUCKET_W-8, by);
    ctx.lineTo(bx+BUCKET_W, by+BUCKET_H); ctx.lineTo(bx, by+BUCKET_H);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(bx+4, by-4, BUCKET_W-8, 6);
    ctx.shadowBlur = 0;

    // Game-over overlay
    if (gameState === 'over') {
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(0,0,CANVAS_W,CANVAS_H);
      ctx.fillStyle = '#ffd60a';
      ctx.font = 'bold 48px "Bebas Neue",sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GAME OVER!', CANVAS_W/2, CANVAS_H/2 - 30);
      ctx.fillStyle = '#fff';
      ctx.font = '26px "Outfit",sans-serif';
      ctx.fillText(`Final Score: ${s.score}`, CANVAS_W/2, CANVAS_H/2 + 20);
      ctx.textAlign = 'left';
    }
  }, [gameState]);

  const gameLoop = useCallback(() => {
    const s = stateRef.current;
    if (!s.running) return;
    const speed = 6;
    if ((s.keys['ArrowLeft']  || s.keys['a'] || s.keys['A']) && s.bucketX > 0)
      s.bucketX = Math.max(0, s.bucketX - speed);
    if ((s.keys['ArrowRight'] || s.keys['d'] || s.keys['D']) && s.bucketX < CANVAS_W - BUCKET_W)
      s.bucketX = Math.min(CANVAS_W - BUCKET_W, s.bucketX + speed);

    s.balls.forEach(b => { b.y += b.speed; });

    const bucketTop = CANVAS_H - BUCKET_H - 10;
    const caught=[], remaining=[];
    s.balls.forEach(b => {
      const inX = b.x+b.radius > s.bucketX && b.x-b.radius < s.bucketX+BUCKET_W;
      const inY = b.y+b.radius >= bucketTop && b.y-b.radius <= CANVAS_H;
      inX && inY ? caught.push(b) : b.y-b.radius < CANVAS_H+20 && remaining.push(b);
    });
    if (caught.length) { s.score += caught.length * 10; setDisplayScore(s.score); }
    s.balls = remaining;

    s.spawnTimer++;
    if (s.spawnTimer >= 42) { s.balls.push(randomBall()); s.spawnTimer = 0; }

    draw();
    s.raf = requestAnimationFrame(gameLoop);
  }, [draw]);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    if (s.raf) cancelAnimationFrame(s.raf);
    if (s.timerInterval) clearInterval(s.timerInterval);
    s.balls=[]; s.score=0; s.timeLeft=GAME_DURATION;
    s.spawnTimer=0; s.bucketX=CANVAS_W/2-BUCKET_W/2; s.running=true;
    setDisplayScore(0); setDisplayTime(GAME_DURATION); setGameState('running');

    s.timerInterval = setInterval(() => {
      s.timeLeft -= 1;
      setDisplayTime(s.timeLeft);
      if (s.timeLeft <= 0) {
        s.running=false; clearInterval(s.timerInterval); cancelAnimationFrame(s.raf);
        setGameState('over'); draw();
      }
    }, 1000);
    s.raf = requestAnimationFrame(gameLoop);
  }, [gameLoop, draw]);

  // Keyboard
  useEffect(() => {
    const s=stateRef.current;
    const dn=e=>{s.keys[e.key]=true;}; const up=e=>{s.keys[e.key]=false;};
    window.addEventListener('keydown',dn); window.addEventListener('keyup',up);
    return ()=>{ window.removeEventListener('keydown',dn); window.removeEventListener('keyup',up); };
  }, []);

  // Touch D-pad helpers
  const pressLeft  = useCallback(()=>{ stateRef.current.keys['ArrowLeft']=true;  }, []);
  const releaseLeft= useCallback(()=>{ stateRef.current.keys['ArrowLeft']=false; }, []);
  const pressRight = useCallback(()=>{ stateRef.current.keys['ArrowRight']=true;  }, []);
  const releaseRight=useCallback(()=>{ stateRef.current.keys['ArrowRight']=false; }, []);

  useEffect(() => { draw(); }, [draw]);
  useEffect(() => () => {
    const s=stateRef.current;
    if(s.raf) cancelAnimationFrame(s.raf);
    if(s.timerInterval) clearInterval(s.timerInterval);
  }, []);

  return (
    <section id="game" className="game">
      <div className="container">
        <div className="game__header">
          <motion.h2
            className="section-title"
            style={{ background:'linear-gradient(135deg,#ffd60a,#ff6b35)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}
            initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
          >
            HOLI COLOR CATCH
          </motion.h2>
          <motion.p
            initial={{ opacity:0 }} whileInView={{ opacity:0.75 }}
            viewport={{ once:true }} transition={{ duration:0.5, delay:0.2 }}
            style={{ textAlign:'center', marginBottom:'1rem' }}
          >
            Catch the falling color balls! Use ← → arrow keys on desktop or the buttons below on mobile.
          </motion.p>
        </div>

        <div className="game__meta">
          <div className="stat"><div className="stat__label">Score</div><div className="stat__value">{displayScore}</div></div>
          <div className="stat">
            <div className="stat__label">Time</div>
            <div className="stat__value" style={{ color: displayTime <= 10 ? '#ff2e93' : undefined }}>{displayTime}s</div>
          </div>
        </div>

        <motion.div
          className="game__canvas-wrap"
          initial={{ opacity:0, scale:0.95 }} whileInView={{ opacity:1, scale:1 }}
          viewport={{ once:true }} transition={{ duration:0.5, delay:0.3 }}
        >
          <canvas ref={canvasRef} id="game-canvas" width={CANVAS_W} height={CANVAS_H} />
        </motion.div>

        {/* Touch D-pad (visible on tablet/mobile via CSS) */}
        <div className="game__dpad" aria-label="Game controls">
          <button
            id="dpad-left"
            onPointerDown={pressLeft}
            onPointerUp={releaseLeft}
            onPointerLeave={releaseLeft}
            aria-label="Move left"
          >←</button>
          <button
            id="dpad-right"
            onPointerDown={pressRight}
            onPointerUp={releaseRight}
            onPointerLeave={releaseRight}
            aria-label="Move right"
          >→</button>
        </div>

        <div className="game__controls">
          <button className="game__btn game__btn--start" onClick={startGame} id="game-start-btn">
            {gameState==='over' ? '🔄 Play Again' : '▶ Start Game'}
          </button>
        </div>
        <p className="game__hint">⌨️ Arrow keys or A / D to move the bucket</p>
      </div>
    </section>
  );
}
