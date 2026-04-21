'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Play, RotateCcw } from 'lucide-react';

const LANES = 5;
const CATCH_Y = 86;
const LANE_WIDTH_PCT = 100 / LANES;

type Box = { id: number; lane: number; y: number };

type GameMutable = {
  boxes: Box[];
  playerLane: number;
  score: number;
  lives: number;
  running: boolean;
  gameOver: boolean;
  nextId: number;
  lastSpawn: number;
  spawnInterval: number;
  speed: number;
};

export default function BolGame() {
  const gameRef = useRef<GameMutable>({
    boxes: [],
    playerLane: 2,
    score: 0,
    lives: 3,
    running: false,
    gameOver: false,
    nextId: 1,
    lastSpawn: 0,
    spawnInterval: 1100,
    speed: 42,
  });
  const rafRef = useRef<number>();
  const lastTsRef = useRef<number>(0);

  const [tick, setTick] = useState(0);

  const stopLoop = useCallback(() => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = undefined;
    }
  }, []);

  const resetGame = useCallback(() => {
    stopLoop();
    const g = gameRef.current;
    g.boxes = [];
    g.playerLane = 2;
    g.score = 0;
    g.lives = 3;
    g.running = false;
    g.gameOver = false;
    g.nextId = 1;
    g.lastSpawn = performance.now();
    g.spawnInterval = 1100;
    g.speed = 42;
    setTick((t) => t + 1);
  }, [stopLoop]);

  const gameOver = useCallback(() => {
    const g = gameRef.current;
    g.running = false;
    g.gameOver = true;
    stopLoop();
    setTick((t) => t + 1);
  }, [stopLoop]);

  const step = useCallback(
    (ts: number) => {
      const g = gameRef.current;
      if (!g.running || g.gameOver) return;

      const last = lastTsRef.current || ts;
      const dt = Math.min((ts - last) / 1000, 0.05);
      lastTsRef.current = ts;

      if (g.lastSpawn === 0) g.lastSpawn = ts;

      const spawnInterval = g.spawnInterval;
      if (ts - g.lastSpawn >= spawnInterval) {
        g.lastSpawn = ts;
        g.boxes.push({
          id: g.nextId++,
          lane: Math.floor(Math.random() * LANES),
          y: -8,
        });
      }

      const nextBoxes: Box[] = [];
      for (const b of g.boxes) {
        const ny = b.y + g.speed * dt;
        if (ny < CATCH_Y) {
          nextBoxes.push({ ...b, y: ny });
        } else {
          if (b.lane === g.playerLane) {
            g.score += 10;
            g.speed = Math.min(95, g.speed + 0.8);
            g.spawnInterval = Math.max(450, g.spawnInterval - 12);
          } else {
            g.lives -= 1;
            if (g.lives <= 0) {
              g.boxes = [];
              gameOver();
              return;
            }
          }
        }
      }
      g.boxes = nextBoxes;

      setTick((x) => x + 1);
      rafRef.current = requestAnimationFrame(step);
    },
    [gameOver]
  );

  const start = useCallback(() => {
    const g = gameRef.current;
    if (g.running) return;
    if (g.gameOver) resetGame();
    g.running = true;
    g.gameOver = false;
    g.lastSpawn = performance.now();
    lastTsRef.current = 0;
    setTick((t) => t + 1);
    rafRef.current = requestAnimationFrame(step);
  }, [resetGame, step]);

  useEffect(() => () => stopLoop(), [stopLoop]);

  const move = useCallback((dir: -1 | 1) => {
    const g = gameRef.current;
    if (!g.running && !g.gameOver) return;
    if (g.gameOver) return;
    const nl = Math.max(0, Math.min(LANES - 1, g.playerLane + dir));
    g.playerLane = nl;
    setTick((x) => x + 1);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        move(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        move(1);
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        const g = gameRef.current;
        if (!g.running && !g.gameOver) start();
        else if (g.gameOver) resetGame();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move, start, resetGame]);

  const g = gameRef.current;

  return (
    <Card className="mx-auto w-full max-w-lg border-blue-200/80 shadow-lg">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl text-blue-900">Bol Konteyner</CardTitle>
        <CardDescription>
          Düşen kutuları konteyner gemisinde yakala. Sol / sağ ok veya A / D;
          boşluk veya Enter ile başlat.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <span className="sr-only" aria-hidden>
          {tick}
        </span>
        <div className="flex justify-between gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Skor: </span>
            <span className="font-bold tabular-nums text-blue-700">{g.score}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Can: </span>
            <span className="font-semibold text-amber-600">
              {'●'.repeat(Math.max(0, g.lives))}
              {'○'.repeat(Math.max(0, 3 - g.lives))}
            </span>
          </div>
        </div>

        <div
          tabIndex={0}
          className="relative mx-auto aspect-[5/7] w-full max-w-[360px] select-none overflow-hidden rounded-xl border-2 border-blue-800/30 bg-gradient-to-b from-sky-200/90 to-blue-100 outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-blue-500"
          onKeyDown={(e) => e.stopPropagation()}
        >
          {/* Liman silüeti */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-slate-600/90 to-slate-500/40" />

          {g.boxes.map((b) => (
            <div
              key={b.id}
              className="absolute flex items-center justify-center"
              style={{
                left: `${b.lane * LANE_WIDTH_PCT}%`,
                width: `${LANE_WIDTH_PCT}%`,
                top: `${b.y}%`,
                transform: 'translateY(-50%)',
              }}
            >
              <div className="h-8 w-[72%] max-w-[52px] rounded border-2 border-amber-900/70 bg-amber-700 shadow-md" />
            </div>
          ))}

          {/* Yakalama çizgisi */}
          <div
            className="pointer-events-none absolute inset-x-2 border-t-2 border-dashed border-blue-600/50"
            style={{ top: `${CATCH_Y}%` }}
          />

          {/* Oyuncu (konteyner istifleyici / vinç tabanı) */}
          <div
            className="absolute bottom-[2%] flex justify-center transition-[left] duration-75 ease-out"
            style={{
              left: `${g.playerLane * LANE_WIDTH_PCT}%`,
              width: `${LANE_WIDTH_PCT}%`,
            }}
          >
            <div className="h-10 w-[80%] max-w-[56px] rounded-t-md border-2 border-blue-900 bg-blue-700 shadow-lg">
              <div className="mx-auto mt-1 h-2 w-1/2 rounded-sm bg-yellow-400" />
            </div>
          </div>

          {!g.running && !g.gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 backdrop-blur-[2px]">
              <p className="mb-3 px-4 text-center text-sm font-medium text-blue-900">
                Konteynerleri yakala, kaçırmadan skoru yükselt.
              </p>
              <Button onClick={start} size="lg" className="gap-2 bg-blue-700 hover:bg-blue-800">
                <Play className="h-5 w-5" />
                Başla
              </Button>
            </div>
          )}

          {g.gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 text-white backdrop-blur-sm">
              <p className="mb-1 text-lg font-bold">Sefer tamam</p>
              <p className="mb-4 text-sm opacity-90">
                Skor: <span className="font-mono font-bold">{g.score}</span>
              </p>
              <Button
                variant="secondary"
                onClick={resetGame}
                className="gap-2 text-blue-900"
              >
                <RotateCcw className="h-4 w-4" />
                Yeniden
              </Button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-12 w-12 shrink-0 p-0"
            aria-label="Sola"
            onClick={() => move(-1)}
            disabled={g.gameOver}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          {!g.running && !g.gameOver ? (
            <Button onClick={start} className="min-w-[120px] gap-2 bg-blue-700 hover:bg-blue-800">
              <Play className="h-4 w-4" />
              Oyna
            </Button>
          ) : g.gameOver ? (
            <Button onClick={resetGame} variant="secondary" className="min-w-[120px] gap-2">
              <RotateCcw className="h-4 w-4" />
              Sıfırla
            </Button>
          ) : (
            <span className="min-w-[120px] text-center text-xs text-muted-foreground">
              Oyun sürüyor
            </span>
          )}
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-12 w-12 shrink-0 p-0"
            aria-label="Sağa"
            onClick={() => move(1)}
            disabled={g.gameOver}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
