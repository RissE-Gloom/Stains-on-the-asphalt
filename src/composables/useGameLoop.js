import { onMounted, onUnmounted } from 'vue'
import { buildBackgroundCache } from '../utils/backgroundRenderer'
import { drawBoot } from '../utils/bootRenderer'
import { playSound, initAudio } from '../utils/audio'

export function useGameLoop(gameState, inputPointer) {
  const {
    canvasRef,
    isPlaying,
    isPaused,
    isGameOver,
    isMuted,
    elapsedSeconds,
    score,
    bestScore,
    recentScoreDelta,
    eliminatedCount,
    escapedCount,
    maxEscaped,
    fullPressureKills,
    pressure,
    combo,
    comboPool,
    highestCombo,
    camPulse,
    eventFeed,
    resetStateOnly,
    finishRun
  } = gameState

  // Внутренние переменные игрового цикла
  let ctx = null
  let animFrameId = null
  let lastTimestamp = 0
  let spawnTimer = 0
  let comboDecayTimer = 0
  let deltaFadeTimer = 0
  let screenShake = 0
  let nextEventId = 1

  // Логическое разрешение игрового мира (16:9)
  const WORLD_W = 960
  const WORLD_H = 540
  const GROUND_Y = 486

  // Используем pointer из useInput
  const pointer = inputPointer

  // Состояние двух гигантских сапог:
  // Задняя нога (back) ПОЛНОСТЬЮ НЕПОДВИЖНА
  // Передняя нога (front) управляется игроком
  const boots = {
    back: {
      x: 585,
      lift: 0.14,
      angle: -0.02,
      scuffs: []
    },
    front: {
      x: 360,
      targetX: 360,
      lift: 0.42,
      targetLift: 0.42,
      angle: -0.06,
      targetAngle: -0.06,
      stompCooldown: 0,
      scuffs: []
    }
  }

  // Пулы игровых объектов
  let ants = []
  let decals = []
  let floatingNumbers = []
  let particles = []
  let backgroundCache = null

  // Добавление строки события в левый верхний угол
  function pushEvent(points, label, colorClass = 'text-white') {
    const id = nextEventId++
    const existing = eventFeed.value.find((e) => e.label === label)
    if (existing) {
      existing.points += points
      existing.ttl = 3.2
      return
    }
    eventFeed.value.unshift({
      id,
      points,
      label,
      colorClass,
      ttl: 3.2
    })
    if (eventFeed.value.length > 4) {
      eventFeed.value.pop()
    }
  }

  // Спавн существ с прогрессией скорости
  function spawnAnt(sideOverride = null) {
    const fromLeft = sideOverride ? sideOverride === 'left' : Math.random() < 0.5
    const timeFactor = elapsedSeconds.value
    const speedBase = 52 + Math.min(185, timeFactor * 1.15)
    ants.push({
      x: fromLeft ? -16 : WORLD_W + 16,
      y: GROUND_Y + (Math.random() * 14 - 4),
      dir: fromLeft ? 1 : -1,
      speed: speedBase * (0.85 + Math.random() * 0.4),
      phase: Math.random() * Math.PI * 2,
      panicking: false,
      height: 22 + Math.random() * 5
    })
  }

  function spawnInitialCrowd() {
    ants = []
    for (let i = 0; i < 24; i++) {
      const fromLeft = Math.random() < 0.5
      ants.push({
        x: 40 + Math.random() * (WORLD_W - 80),
        y: GROUND_Y + (Math.random() * 14 - 4),
        dir: fromLeft ? 1 : -1,
        speed: 52 + Math.random() * 24,
        phase: Math.random() * Math.PI * 2,
        panicking: false,
        height: 23 + Math.random() * 4
      })
    }
  }

  // Обработка удара / приземления сапога
  function executeStompImpact(boot) {
    playSound('stomp', isMuted.value)
    screenShake = 8 + (pressure.value / 100) * 7

    const minX = boot.x - 155
    const maxX = boot.x + 74
    const isFullPressure = pressure.value >= 88

    let hitsThisStomp = 0
    const survivors = []

    ants.forEach((ant) => {
      if (ant.x >= minX && ant.x <= maxX) {
        hitsThisStomp++

        // Добавляем след на землю
        decals.push({
          x: ant.x + (Math.random() * 10 - 5),
          y: GROUND_Y + 6 + (Math.random() * 12 - 4),
          rx: 8 + Math.random() * 8,
          ry: 2.5 + Math.random() * 2
        })
        if (decals.length > 140) decals.shift()

        // Добавляем след на носок сапога
        if (boot.scuffs.length < 28 && Math.random() < 0.65) {
          boot.scuffs.push({
            x: -145 + Math.random() * 90,
            y: -36 - Math.random() * 34,
            r: 2.5 + Math.random() * 4
          })
        }

        // Всплывающие синие цифры
        const pts = isFullPressure ? 7 : (Math.random() < 0.5 ? 6 : 5)
        floatingNumbers.push({
          x: ant.x + (Math.random() * 16 - 8),
          y: GROUND_Y - 14 - Math.random() * 24,
          vy: -38 - Math.random() * 22,
          text: `+${pts}`,
          color: pts === 7 ? '#56cfe1' : '#4ea8de',
          alpha: 1.0
        })

        // Частицы брызг
        for (let p = 0; p < 3; p++) {
          particles.push({
            x: ant.x,
            y: GROUND_Y - 4,
            vx: (Math.random() - 0.5) * 140,
            vy: -40 - Math.random() * 95,
            life: 0.45 + Math.random() * 0.25
          })
        }
      } else {
        survivors.push(ant)
      }
    })

    ants = survivors

    if (hitsThisStomp > 0) {
      playSound('hit', isMuted.value, combo.value)
      eliminatedCount.value += hitsThisStomp
      if (isFullPressure) {
        fullPressureKills.value += hitsThisStomp
      }
      combo.value += hitsThisStomp
      comboDecayTimer = 2.6

      if (combo.value > highestCombo.value) {
        highestCombo.value = combo.value
      }

      const baseGain = hitsThisStomp * (isFullPressure ? 7 : 6)
      const bonusGain = Math.floor(hitsThisStomp * (1 + combo.value * 0.08))
      score.value += baseGain
      recentScoreDelta.value += bonusGain
      comboPool.value += baseGain + bonusGain
      deltaFadeTimer = 1.6

      // Триггер пульсации камеры
      camPulse.value = true
      setTimeout(() => { camPulse.value = false }, 120)

      // События в левый верхний угол
      if (isFullPressure) {
        pushEvent(hitsThisStomp * 3, 'Full Pressure Kills', 'text-[#ffd166]')
        playSound('bonus', isMuted.value)
      } else if (hitsThisStomp >= 4) {
        pushEvent(hitsThisStomp * 2, 'Dying Screams Cut Short', 'text-white')
      }

      if (hitsThisStomp === 1 && ants.length <= 6) {
        pushEvent(1, 'Ants that Died Alone', 'text-[#c77dff]')
      }

      if (combo.value >= 25 && combo.value % 25 === 0) {
        pushEvent(combo.value, 'Highest Kill Combo', 'text-[#72efdd]')
        playSound('bonus', isMuted.value)
      }

      if (score.value + recentScoreDelta.value > bestScore.value) {
        bestScore.value = score.value + recentScoreDelta.value
        localStorage.setItem('generic_cam_best', String(bestScore.value))
      }
    } else {
      // Промах - штраф
      const penalty = isFullPressure ? 25 : 6
      floatingNumbers.push({
        x: boot.x - 40,
        y: GROUND_Y - 26,
        vy: -30,
        text: `-${penalty}`,
        color: '#e63946',
        alpha: 1.0
      })
    }
  }

  // Удар ПЕРЕДНЕЙ ногой (задняя остаётся неподвижной)
  function triggerFrontStomp() {
    if (!isPlaying.value || isGameOver.value) return
    if (isPaused.value) return

    const frontBoot = boots.front
    const clampedX = Math.max(170, Math.min(WORLD_W - 90, pointer.x + 45))
    frontBoot.x = clampedX
    frontBoot.targetX = clampedX
    frontBoot.targetLift = 0
    frontBoot.targetAngle = 0

    pressure.value = Math.min(100, pressure.value + 16)
    executeStompImpact(frontBoot)
  }

  // Обработка отпускания кнопки - нога поднимается в замах
  function onPointerUpHandler() {
    boots.front.targetLift = 0.38
    boots.front.targetAngle = -0.05
  }

  // Главный игровой цикл - UPDATE
  function update(dt) {
    if (!isPlaying.value || isPaused.value || isGameOver.value) return

    elapsedSeconds.value += dt

    const frontBoot = boots.front
    const clampedCursorX = Math.max(170, Math.min(WORLD_W - 90, pointer.x + 45))

    // Удержание кнопки накапливает PRESSURE
    if (pointer.isDown) {
      pointer.holdTime += dt
      pressure.value = Math.min(100, pressure.value + dt * 54)
      frontBoot.targetX = clampedCursorX
      frontBoot.targetLift = 0
      frontBoot.targetAngle = 0

      if (pressure.value >= 90) {
        frontBoot.stompCooldown -= dt
        if (frontBoot.stompCooldown <= 0) {
          frontBoot.stompCooldown = 0.2
          executeStompImpact(frontBoot)
        }
      }
    } else {
      // В замахе передняя нога следует за курсором
      frontBoot.targetX = clampedCursorX
      frontBoot.targetLift = 0.38
      frontBoot.targetAngle = -0.05
      pressure.value = Math.max(8, pressure.value - dt * 18)
    }

    // Таймер сброса комбо
    if (combo.value > 0) {
      comboDecayTimer -= dt
      if (comboDecayTimer <= 0) {
        combo.value = 0
      }
    }

    // Слияние красного прироста очков в основной счёт
    if (recentScoreDelta.value > 0) {
      deltaFadeTimer -= dt
      if (deltaFadeTimer <= 0) {
        score.value += recentScoreDelta.value
        recentScoreDelta.value = 0
      }
    }

    // Затухание ленты событий
    for (let i = eventFeed.value.length - 1; i >= 0; i--) {
      eventFeed.value[i].ttl -= dt
      if (eventFeed.value[i].ttl <= 0) {
        eventFeed.value.splice(i, 1)
      }
    }

    // Плавная интерполяция ТОЛЬКО переднего сапога (задний неподвижен)
    frontBoot.x += (frontBoot.targetX - frontBoot.x) * Math.min(1, dt * 16)
    frontBoot.lift += (frontBoot.targetLift - frontBoot.lift) * Math.min(1, dt * 20)
    frontBoot.angle += (frontBoot.targetAngle - frontBoot.angle) * Math.min(1, dt * 18)

    // Спавн новых существ с прогрессией
    spawnTimer -= dt
    if (spawnTimer <= 0) {
      const elapsed = elapsedSeconds.value
      const batchSize = 1 + Math.floor(elapsed / 22) + (Math.random() < 0.45 ? 1 : 0)
      for (let i = 0; i < Math.min(6, batchSize); i++) {
        spawnAnt()
      }
      spawnTimer = Math.max(0.08, 0.46 / (1 + elapsed * 0.035))
    }

    // Обновление движения существ
    for (let i = ants.length - 1; i >= 0; i--) {
      const ant = ants[i]
      ant.phase += dt * (16 + elapsedSeconds.value * 0.12)

      const distToBoot = Math.abs(ant.x - (frontBoot.x - 45))
      ant.panicking = distToBoot < 120 && frontBoot.lift < 0.22

      const currentSpeed = ant.panicking ? ant.speed * 1.45 : ant.speed
      ant.x += ant.dir * currentSpeed * dt

      // Проверка убежавших существ
      const escapedRight = ant.dir > 0 && ant.x > WORLD_W + 22
      const escapedLeft = ant.dir < 0 && ant.x < -22
      if (escapedRight || escapedLeft) {
        ants.splice(i, 1)
        escapedCount.value++
        if (escapedCount.value >= maxEscaped) {
          finishRun(`УБЕЖАЛО ${maxEscaped} СУЩЕСТВ!`)
          return
        }
      }
    }

    // Обновление всплывающих цифр
    for (let i = floatingNumbers.length - 1; i >= 0; i--) {
      const fn = floatingNumbers[i]
      fn.y += fn.vy * dt
      fn.alpha -= dt * 1.15
      if (fn.alpha <= 0) {
        floatingNumbers.splice(i, 1)
      }
    }

    // Обновление частиц
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.vy += 320 * dt
      p.life -= dt
      if (p.life <= 0) {
        particles.splice(i, 1)
      }
    }

    if (screenShake > 0) {
      screenShake = Math.max(0, screenShake - dt * 45)
    }
  }

  // Главный игровой цикл - RENDER
  function render() {
    if (!ctx) return

    ctx.save()
    
    // Тряска камеры
    if (screenShake > 0.1) {
      const sx = (Math.random() - 0.5) * screenShake
      const sy = (Math.random() - 0.5) * screenShake
      ctx.translate(sx, sy)
    }

    // 1. Фон
    if (backgroundCache) {
      ctx.drawImage(backgroundCache, 0, 0)
    }

    // 2. Следы на пешеходном переходе
    decals.forEach((d) => {
      ctx.fillStyle = 'rgba(10, 8, 16, 0.85)'
      ctx.beginPath()
      ctx.ellipse(d.x, d.y, d.rx, d.ry, 0, 0, Math.PI * 2)
      ctx.fill()
    })

    // 3. Пиксельные существа
    ants.forEach((ant) => {
      const bob = Math.abs(Math.sin(ant.phase)) * 2.5
      const ax = Math.round(ant.x)
      const ay = Math.round(ant.y - bob)

      ctx.fillStyle = '#07060d'
      ctx.fillRect(ax - 5, ay - ant.height + 6, 10, ant.height - 6)
      ctx.fillRect(ax - 4, ay - ant.height, 8, 7)
      ctx.fillRect(ax - 4, ay - ant.height - 4, 2, 4)
      ctx.fillRect(ax + 2, ay - ant.height - 4, 2, 4)
      
      ctx.fillStyle = '#ffffff'
      const eyeOffsetX = ant.dir > 0 ? 1 : -3
      ctx.fillRect(ax + eyeOffsetX, ay - ant.height + 2, 2, 2)
    })

    // 4. Гигантские сапоги: задний (back) неподвижный, затем передний (front)
    drawBoot(ctx, boots.back, false, GROUND_Y)
    drawBoot(ctx, boots.front, true, GROUND_Y)

    // 5. Частицы
    ctx.fillStyle = '#090710'
    particles.forEach((p) => {
      ctx.fillRect(p.x - 2, p.y - 2, 4, 4)
    })

    // 6. Всплывающие числа
    ctx.font = 'bold 20px "VT323", monospace'
    ctx.textAlign = 'center'
    floatingNumbers.forEach((fn) => {
      ctx.globalAlpha = Math.max(0, fn.alpha)
      ctx.fillStyle = '#05040a'
      ctx.fillText(fn.text, fn.x + 1.5, fn.y + 1.5)
      ctx.fillStyle = fn.color
      ctx.fillText(fn.text, fn.x, fn.y)
    })
    ctx.globalAlpha = 1

    // 7. Прицел
    if (isPlaying.value && !isPaused.value && !isGameOver.value) {
      ctx.save()
      ctx.translate(pointer.x, pointer.y)
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(0, 0, pointer.isDown ? 7 : 9, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-1.5, -1.5, 3, 3)
      ctx.restore()
    }

    ctx.restore()
  }

  function loop(timestamp) {
    const rawDt = (timestamp - lastTimestamp) / 1000
    lastTimestamp = timestamp
    const dt = Math.min(0.05, Math.max(0, rawDt))

    update(dt)
    render()

    animFrameId = requestAnimationFrame(loop)
  }

  function initGame() {
    const canvas = canvasRef.value
    if (canvas) {
      canvas.width = WORLD_W
      canvas.height = WORLD_H
      ctx = canvas.getContext('2d')
      ctx.imageSmoothingEnabled = false
    }
    
    initAudio()
    backgroundCache = buildBackgroundCache(WORLD_W, WORLD_H, GROUND_Y)
    spawnInitialCrowd()
    
    // Сброс состояния сапог
    boots.back.x = 585
    boots.back.lift = 0.14
    boots.back.angle = -0.02
    boots.back.scuffs = []
    
    boots.front.x = 360
    boots.front.targetX = 360
    boots.front.lift = 0.42
    boots.front.targetLift = 0.42
    boots.front.angle = -0.06
    boots.front.targetAngle = -0.06
    boots.front.scuffs = []
    
    decals = []
    floatingNumbers = []
    particles = []

    lastTimestamp = performance.now()
    animFrameId = requestAnimationFrame(loop)
  }

  onMounted(() => {
    initGame()
  })

  onUnmounted(() => {
    if (animFrameId) cancelAnimationFrame(animFrameId)
  })

  return {
    triggerFrontStomp,
    onPointerUpHandler,
    initGame
  }
}
