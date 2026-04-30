import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Play } from 'lucide-react';
import { Point, Direction, GameState } from '../types';
import { GRID_SIZE, INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from '../constants';

const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
    food: { x: 15, y: 15 },
    direction: Direction.UP,
    isGameOver: false,
    score: 0,
    highScore: parseInt(localStorage.getItem('snakeHighScore') || '0'),
  });
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState({
      snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
      food: { x: 15, y: 15 },
      direction: Direction.UP,
      isGameOver: false,
      score: 0,
      highScore: parseInt(localStorage.getItem('snakeHighScore') || '0'),
    });
    setSpeed(INITIAL_SPEED);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameState.isGameOver || isPaused) return;

    setGameState(prev => {
      const head = prev.snake[0];
      const newHead = { ...head };

      switch (prev.direction) {
        case Direction.UP: newHead.y -= 1; break;
        case Direction.DOWN: newHead.y += 1; break;
        case Direction.LEFT: newHead.x -= 1; break;
        case Direction.RIGHT: newHead.x += 1; break;
      }

      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        handleGameOver(prev.score);
        return { ...prev, isGameOver: true };
      }

      if (prev.snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        handleGameOver(prev.score);
        return { ...prev, isGameOver: true };
      }

      const newSnake = [newHead, ...prev.snake];
      let newFood = prev.food;
      let newScore = prev.score;

      if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
        newFood = generateFood(newSnake);
        newScore += 10;
        setSpeed(s => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return { ...prev, snake: newSnake, food: newFood, score: newScore };
    });
  }, [gameState.isGameOver, isPaused, generateFood]);

  const handleGameOver = (score: number) => {
    const currentHighScore = parseInt(localStorage.getItem('snakeHighScore') || '0');
    if (score > currentHighScore) {
      localStorage.setItem('snakeHighScore', score.toString());
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (isPaused) {
        if (key === ' ') setIsPaused(false);
        return;
      }
      
      setGameState(prev => {
        switch (key) {
          case 'arrowup': case 'w': if (prev.direction !== Direction.DOWN) return { ...prev, direction: Direction.UP }; break;
          case 'arrowdown': case 's': if (prev.direction !== Direction.UP) return { ...prev, direction: Direction.DOWN }; break;
          case 'arrowleft': case 'a': if (prev.direction !== Direction.RIGHT) return { ...prev, direction: Direction.LEFT }; break;
          case 'arrowright': case 'd': if (prev.direction !== Direction.LEFT) return { ...prev, direction: Direction.RIGHT }; break;
        }
        return prev;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused]);

  useEffect(() => {
    const loop = (time: number) => {
      if (time - lastUpdateRef.current > speed) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    ctx.fillStyle = '#0c0c12';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(0, 243, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath(); ctx.moveTo(i * size, 0); ctx.lineTo(i * size, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * size); ctx.lineTo(canvas.width, i * size); ctx.stroke();
    }

    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.fillStyle = '#ff00ff';
    ctx.beginPath();
    ctx.arc(gameState.food.x * size + size / 2, gameState.food.y * size + size / 2, size / 3, 0, Math.PI * 2);
    ctx.fill();

    gameState.snake.forEach((segment, index) => {
      ctx.shadowBlur = index === 0 ? 15 : 5;
      ctx.shadowColor = '#00f3ff';
      ctx.fillStyle = index === 0 ? '#00f3ff' : 'rgba(0, 243, 255, 0.6)';
      
      const padding = 1.5;
      ctx.fillRect(
        segment.x * size + padding,
        segment.y * size + padding,
        size - padding * 2,
        size - padding * 2
      );
    });

    ctx.shadowBlur = 0;
  }, [gameState, speed]);

  return (
    <div id="snake-container" className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full px-2">
        <div className="text-left">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">SCORE</p>
          <p className="text-3xl font-bold neon-text-cyan font-display">{gameState.score.toString().padStart(5, '0')}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">TOP SCORE</p>
          <p className="text-3xl font-bold neon-text-pink font-display">{gameState.highScore.toString().padStart(5, '0')}</p>
        </div>
      </div>

      <div className="relative">
        <div className="p-1 rounded-lg bg-black border-4 border-black shadow-2xl relative">
          <canvas
            ref={canvasRef}
            width={440}
            height={440}
            className="rounded-sm bg-[#0c0c12]"
          />
        </div>

        <AnimatePresence>
          {(isPaused || gameState.isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/85 backdrop-blur-md rounded-lg"
            >
              {gameState.isGameOver ? (
                <div className="text-center space-y-8">
                  <h2 className="text-5xl font-display font-bold neon-text-pink tracking-tighter">DATA CORRUPT</h2>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-3 mx-auto px-8 py-4 bg-neon-pink/10 hover:bg-neon-pink/20 border border-neon-pink text-neon-pink font-bold rounded-sm transition-all duration-300 hover:scale-105"
                  >
                    <RotateCcw size={20} />
                    SYSTEM RESTORE
                  </button>
                </div>
              ) : (
                <div className="text-center space-y-6">
                  <h2 className="text-3xl font-display font-bold neon-text-cyan tracking-widest animate-pulse">STANDBY...</h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-3 mx-auto px-10 py-4 bg-neon-cyan text-black font-black rounded-sm hover:scale-105 transition-all shadow-[0_0_25px_rgba(0,243,255,0.6)] font-display"
                  >
                    <Play size={20} fill="black" />
                    EXECUTE
                  </button>
                  <p className="text-[10px] text-neon-cyan/40 font-mono tracking-[0.4em] uppercase">Ready for input</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SnakeGame;
