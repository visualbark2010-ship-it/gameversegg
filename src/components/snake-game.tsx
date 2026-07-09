import { useEffect, useRef, useState, useCallback } from "react"
import { createClient } from "@supabase/supabase-js"
import { Play, Pause, RotateCcw, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"

// Read player name from localStorage (set by site-settings)
function getPlayerName() {
  try {
    const settings = localStorage.getItem("gameverse_settings")
    if (settings) {
      const parsed = JSON.parse(settings)
      if (parsed.playerName) return parsed.playerName
    }
  } catch {}
  return "Anonymous"
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = createClient(supabaseUrl, supabaseAnonKey)

const CELL_SIZE = 16
const GRID_WIDTH = 20
const GRID_HEIGHT = 15
const INITIAL_SPEED = 150
const GAME_ID = "550e8400-e29b-41d4-a716-446655440010" // snake-classic UUID

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT"
type Position = { x: number; y: number }

interface Score {
  player_name: string
  score: number
  achieved_at: string
}

export function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState<Score | null>(null)
  const [topScores, setTopScores] = useState<Score[]>([])
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  // Game state refs (use refs for requestAnimationFrame)
  const snakeRef = useRef<Position[]>([{ x: 10, y: 7 }])
  const foodRef = useRef<Position>({ x: 5, y: 5 })
  const directionRef = useRef<Direction>("RIGHT")
  const nextDirectionRef = useRef<Direction>("RIGHT")
  const scoreRef = useRef(0)
  const gameLoopRef = useRef<number | null>(null)
  const lastUpdateRef = useRef(0)
  const gameOverRef = useRef(false)

  const generateFood = useCallback(() => {
    let newFood: Position
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_WIDTH),
        y: Math.floor(Math.random() * GRID_HEIGHT),
      }
    } while (
      snakeRef.current.some(
        (seg) => seg.x === newFood.x && seg.y === newFood.y
      )
    )
    foodRef.current = newFood
  }, [])

  const resetGame = useCallback(() => {
    snakeRef.current = [{ x: 10, y: 7 }]
    directionRef.current = "RIGHT"
    nextDirectionRef.current = "RIGHT"
    scoreRef.current = 0
    setScore(0)
    gameOverRef.current = false
    setGameOver(false)
    generateFood()
  }, [generateFood])

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = GRID_WIDTH * CELL_SIZE
    const height = GRID_HEIGHT * CELL_SIZE

    // Clear canvas
    ctx.fillStyle = "oklch(0.12 0.02 265)"
    ctx.fillRect(0, 0, width, height)

    // Draw grid (subtle)
    ctx.strokeStyle = "oklch(0.2 0.02 265)"
    ctx.lineWidth = 0.5
    for (let x = 0; x <= GRID_WIDTH; x++) {
      ctx.beginPath()
      ctx.moveTo(x * CELL_SIZE, 0)
      ctx.lineTo(x * CELL_SIZE, height)
      ctx.stroke()
    }
    for (let y = 0; y <= GRID_HEIGHT; y++) {
      ctx.beginPath()
      ctx.moveTo(0, y * CELL_SIZE)
      ctx.lineTo(width, y * CELL_SIZE)
      ctx.stroke()
    }

    // Draw food with glow
    const food = foodRef.current
    ctx.shadowColor = "oklch(0.72 0.18 155)"
    ctx.shadowBlur = 12
    ctx.fillStyle = "oklch(0.72 0.18 155)"
    ctx.beginPath()
    ctx.arc(
      food.x * CELL_SIZE + CELL_SIZE / 2,
      food.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE / 2 - 2,
      0,
      Math.PI * 2
    )
    ctx.fill()
    ctx.shadowBlur = 0

    // Draw snake
    snakeRef.current.forEach((seg, i) => {
      const isHead = i === 0
      const shade = 1 - i * 0.03
      ctx.fillStyle = isHead
        ? "oklch(0.72 0.18 155)"
        : `oklch(${shade * 0.6} 0.15 155)`
      ctx.shadowColor = isHead ? "oklch(0.72 0.18 155 / 50%)" : "transparent"
      ctx.shadowBlur = isHead ? 8 : 0
      ctx.beginPath()
      ctx.roundRect(
        seg.x * CELL_SIZE + 1,
        seg.y * CELL_SIZE + 1,
        CELL_SIZE - 2,
        CELL_SIZE - 2,
        isHead ? 4 : 2
      )
      ctx.fill()
      ctx.shadowBlur = 0
    })
  }, [])

  const gameLoop = useCallback(
    (timestamp: number) => {
      if (gameOverRef.current || !isPlaying || isPaused) return

      if (timestamp - lastUpdateRef.current >= INITIAL_SPEED) {
        lastUpdateRef.current = timestamp
        directionRef.current = nextDirectionRef.current

        const snake = snakeRef.current
        const head = { ...snake[0] }

        switch (directionRef.current) {
          case "UP":
            head.y -= 1
            break
          case "DOWN":
            head.y += 1
            break
          case "LEFT":
            head.x -= 1
            break
          case "RIGHT":
            head.x += 1
            break
        }

        // Check wall collision
        if (
          head.x < 0 ||
          head.x >= GRID_WIDTH ||
          head.y < 0 ||
          head.y >= GRID_HEIGHT
        ) {
          endGame()
          return
        }

        // Check self collision
        if (snake.some((seg) => seg.x === head.x && seg.y === head.y)) {
          endGame()
          return
        }

        snake.unshift(head)

        // Check food
        const food = foodRef.current
        if (head.x === food.x && head.y === food.y) {
          scoreRef.current += 10
          setScore(scoreRef.current)
          generateFood()
        } else {
          snake.pop()
        }

        draw()
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop)
    },
    [isPlaying, isPaused, draw, generateFood]
  )

  const endGame = useCallback(() => {
    gameOverRef.current = true
    setGameOver(true)
    setIsPlaying(false)
    if (gameLoopRef.current) {
      cancelAnimationFrame(gameLoopRef.current)
    }
    saveScore(scoreRef.current)
  }, [])

  const saveScore = async (finalScore: number) => {
    try {
      const playerName = getPlayerName()
      await supabase.from("game_scores").insert({
        game_id: GAME_ID,
        session_token: crypto.randomUUID(),
        score: finalScore,
        player_name: playerName,
      })
      fetchLeaderboard()
    } catch {
      console.error("Failed to save score")
    }
  }

  const fetchLeaderboard = async () => {
    try {
      const { data } = await supabase
        .from("game_scores")
        .select("player_name, score, achieved_at")
        .eq("game_id", GAME_ID)
        .order("score", { ascending: false })
        .limit(10)
      setTopScores(data || [])
      if (data && data.length > 0) {
        setHighScore(data[0])
      }
    } catch {
      console.error("Failed to fetch leaderboard")
    }
  }

  const startGame = () => {
    resetGame()
    setIsPlaying(true)
    setIsPaused(false)
    setGameOver(false)
    lastUpdateRef.current = 0
    gameLoopRef.current = requestAnimationFrame(gameLoop)
  }

  const togglePause = () => {
    if (!isPlaying) return
    setIsPaused(!isPaused)
    if (!isPaused && gameLoopRef.current === null) {
      gameLoopRef.current = requestAnimationFrame(gameLoop)
    }
  }

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying || isPaused) return

      const keyMap: Record<string, Direction> = {
        ArrowUp: "UP",
        ArrowDown: "DOWN",
        ArrowLeft: "LEFT",
        ArrowRight: "RIGHT",
        w: "UP",
        s: "DOWN",
        a: "LEFT",
        d: "RIGHT",
      }

      const newDir = keyMap[e.key]
      if (newDir) {
        e.preventDefault()
        const opposite: Record<Direction, Direction> = {
          UP: "DOWN",
          DOWN: "UP",
          LEFT: "RIGHT",
          RIGHT: "LEFT",
        }
        if (opposite[newDir] !== directionRef.current) {
          nextDirectionRef.current = newDir
        }
      }

      if (e.key === " ") {
        e.preventDefault()
        togglePause()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isPlaying, isPaused])

  // Initial draw and fetch
  useEffect(() => {
    draw()
    fetchLeaderboard()
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current)
    }
  }, [draw])

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "var(--glass-surface)", border: "1px solid oklch(0.72 0.18 155 / 30%)" }}>
      {/* Header */}
      <div className="px-5 py-3 border-b border-border flex items-center justify-between" style={{ background: "oklch(0.72 0.18 155 / 8%)" }}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">🐍</span>
          <div>
            <h3 className="text-sm font-bold text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>Snake Classic</h3>
            <p className="text-xs text-muted-foreground">Arrow keys or WASD to move, Space to pause</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xl font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>{score}</p>
            <p className="text-[10px] text-muted-foreground">Score</p>
          </div>
          {highScore && (
            <div className="text-right px-3 py-1 rounded-lg" style={{ background: "oklch(0.78 0.18 65 / 12%)" }}>
              <p className="text-sm font-bold" style={{ color: "oklch(0.78 0.18 65)", fontFamily: "Orbitron, sans-serif" }}>{highScore.score}</p>
              <p className="text-[9px] text-muted-foreground">Top Score</p>
            </div>
          )}
        </div>
      </div>

      {/* Game Area */}
      <div className="relative p-4 flex justify-center">
        <canvas
          ref={canvasRef}
          width={GRID_WIDTH * CELL_SIZE}
          height={GRID_HEIGHT * CELL_SIZE}
          className="rounded-lg"
          style={{ maxWidth: "100%", height: "auto" }}
        />

        {/* Overlay for Game Over / Start */}
        {(!isPlaying || gameOver) && (
          <div className="absolute inset-4 flex items-center justify-center rounded-lg" style={{ background: "oklch(0 0 0 / 70%)" }}>
            <div className="text-center">
              {gameOver && (
                <>
                  <p className="text-3xl font-black mb-2" style={{ color: "oklch(0.72 0.18 155)", fontFamily: "Orbitron, sans-serif" }}>Game Over!</p>
                  <p className="text-lg text-white mb-4">Score: {score}</p>
                </>
              )}
              <Button
                onClick={startGame}
                className="gap-2"
                style={{ background: "oklch(0.72 0.18 155)" }}
              >
                <Play className="size-4" />
                {gameOver ? "Play Again" : "Start Game"}
              </Button>
            </div>
          </div>
        )}

        {/* Pause overlay */}
        {isPlaying && isPaused && (
          <div className="absolute inset-4 flex items-center justify-center rounded-lg" style={{ background: "oklch(0 0 0 / 70%)" }}>
            <div className="text-center">
              <p className="text-2xl font-black text-white mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>Paused</p>
              <Button onClick={togglePause} className="gap-2" style={{ background: "oklch(0.72 0.18 155)" }}>
                <Play className="size-4" /> Resume
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="px-5 py-3 border-t border-border flex items-center justify-between">
        <div className="flex gap-2">
          {isPlaying && !gameOver && (
            <Button size="sm" variant="outline" onClick={togglePause} className="gap-1.5">
              {isPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
              {isPaused ? "Resume" : "Pause"}
            </Button>
          )}
          {isPlaying && !gameOver && (
            <Button size="sm" variant="outline" onClick={() => { resetGame(); draw(); setGameOver(false); }} className="gap-1.5">
              <RotateCcw className="size-4" /> Reset
            </Button>
          )}
        </div>
        <Button size="sm" variant="outline" onClick={() => setShowLeaderboard(!showLeaderboard)} className="gap-1.5">
          <Trophy className="size-4" style={{ color: "oklch(0.78 0.18 65)" }} />
          {showLeaderboard ? "Hide Leaderboard" : "Leaderboard"}
        </Button>
      </div>

      {/* Leaderboard */}
      {showLeaderboard && (
        <div className="px-5 pb-4">
          <div className="rounded-xl overflow-hidden" style={{ background: "oklch(1 0 0 / 5%)", border: "1px solid var(--glass-border-color)" }}>
            <div className="grid grid-cols-12 gap-2 px-4 py-2 text-xs font-semibold text-muted-foreground border-b border-border" style={{ background: "oklch(1 0 0 / 3%)" }}>
              <div className="col-span-1">#</div>
              <div className="col-span-6">Player</div>
              <div className="col-span-3 text-right">Score</div>
              <div className="col-span-2 text-right">Date</div>
            </div>
            <div className="max-h-48 overflow-y-auto">
              {topScores.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-muted-foreground">No scores yet. Be the first!</div>
              ) : (
                topScores.map((s, i) => (
                  <div key={i} className="grid grid-cols-12 gap-2 px-4 py-2 text-sm border-b border-border/50 last:border-0 hover:bg-white/5 transition-colors">
                    <div className="col-span-1 font-bold text-muted-foreground">{i + 1}</div>
                    <div className="col-span-6 font-semibold text-foreground truncate">{s.player_name}</div>
                    <div className="col-span-3 text-right font-black" style={{ color: i === 0 ? "oklch(0.78 0.18 65)" : "oklch(0.72 0.18 155)", fontFamily: "Orbitron, sans-serif" }}>{s.score}</div>
                    <div className="col-span-2 text-right text-xs text-muted-foreground">{new Date(s.achieved_at).toLocaleDateString()}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
