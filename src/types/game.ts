import type { CamExpression } from '../config/gameConfig'

/**
 * Типы игровых сущностей
 */

export interface Ant {
  x: number
  y: number
  dir: 1 | -1 // Направление движения
  speed: number
  phase: number // Фаза анимации ходьбы
  panicking: boolean // Паника при приближении сапога
  height: number // Высота существа для рендеринга
}

export interface BootState {
  x: number
  targetX?: number // Опционально для задней ноги
  lift: number // 0 = на земле, 1 = высоко поднята
  targetLift?: number // Опционально для задней ноги
  angle: number
  targetAngle?: number // Опционально для задней ноги
  stompCooldown?: number // Только для передней ноги
  scuffs: Scuff[] // Следы на подошве
}

export interface Scuff {
  x: number
  y: number
  r: number // Радиус
}

export interface Decal {
  x: number
  y: number
  rx: number // Радиус X (эллипс)
  ry: number // Радиус Y
}

export interface FloatingNumber {
  x: number
  y: number
  vy: number // Скорость по Y
  text: string
  color: string
  alpha: number
}

export interface Particle {
  x: number
  y: number
  vx: number // Скорость по X
  vy: number // Скорость по Y
  life: number // Оставшееся время жизни
}

export interface EventFeedItem {
  id: number
  points: number
  label: string
  colorClass: string
  ttl: number // Time to live
}

export interface GameStats {
  elapsedSeconds: number
  score: number
  eliminatedCount: number
  escapedCount: number // НОВОЕ: счётчик убежавших
  maxEscaped: number   // НОВОЕ: лимит убежавших
  pressure: number
  combo: number
  comboPool: number
  highestCombo: number
  bestScore: number
  fullPressureKills: number // НОВОЕ: убийства при полном давлении
  isGameOver: boolean       // НОВОЕ: флаг окончания игры
  gameOverReason: string    // НОВОЕ: причина окончания
}

export interface PointerState {
  x: number
  y: number
  isDown: boolean
  holdTime: number
}

export interface BootsState {
  back: BootState  // Задняя нога (неподвижная)
  front: BootState // Передняя нога (управляемая)
}

export { CamExpression }
