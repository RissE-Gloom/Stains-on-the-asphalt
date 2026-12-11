/**
 * Баланс игры и настройки геймплея
 */

export const GAME_CONFIG = {
  // Логические размеры игрового мира (16:9)
  WORLD_WIDTH: 960,
  WORLD_HEIGHT: 540,
  GROUND_Y: 486, // ОБНОВЛЕНО

  // Лимиты
  maxEscaped: 100, // Максимум убежавших существ до Game Over
  maxDecals: 140,

  // Спавн существ
  initialAntCount: 28,
  baseSpawnInterval: 0.48,
  spawnAcceleration: 0.0015,

  // Скорость существ
  baseSpeed: 48,
  speedIncrease: 75,
  speedAcceleration: 0.35,
  panicSpeedMultiplier: 1.45,

  // Очки и комбо
  baseHitPoints: 6,
  fullPressurePoints: 7,
  fullPressureThreshold: 88,
  comboMultiplier: 0.08,
  comboDecayTime: 2.6,

  // Штрафы
  missPenalty: 6,
  fullPressureMissPenalty: 25,

  // Давление (Pressure)
  initialPressure: 20,
  pressurePerStomp: 16,
  pressureHoldRate: 52,
  pressureDecayRate: 18,
  minPressure: 8,
  maxPressure: 100,
  fullPressureContinuousStompInterval: 0.22,

  // Эмоции камеры
  camExpressions: {
    smug: { pressureMin: 0, comboMin: 0 },
    intense: { pressureMin: 55, comboMin: 0, escapedPercent: 0.7 },
    ecstatic: { pressureMin: 88, comboMin: 18 }
  },

  // Батарея
  batteryBars: [
    { threshold: 0, bars: 0 },
    { threshold: 15, bars: 1 },
    { threshold: 40, bars: 2 }, // ОБНОВЛЕНО
    { threshold: 75, bars: 3 }  // ОБНОВЛЕНО
  ],

  // События
  eventTTL: 3.2,
  maxEventsInFeed: 4,

  // Анимация и физика
  screenShakeBase: 8,
  screenShakePressureMultiplier: 7,
  screenShakeDecay: 45,
  bootLiftHeight: 165,
  bootInterpolationSpeed: 16,
  bootLiftInterpolationSpeed: 18,

  // Частицы
  particlesPerHit: 3,
  particleLifetime: 0.45
} as const

export type CamExpression = 'smug' | 'intense' | 'ecstatic'
