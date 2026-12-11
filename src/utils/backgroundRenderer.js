export function buildBackgroundCache(WORLD_W, WORLD_H, GROUND_Y) {
  const off = document.createElement('canvas')
  off.width = WORLD_W
  off.height = WORLD_H
  const bctx = off.getContext('2d')

  // 1. Градиент сумеречного/ночного неба
  const skyGrad = bctx.createLinearGradient(0, 0, 0, GROUND_Y)
  skyGrad.addColorStop(0, '#5a397a')
  skyGrad.addColorStop(0.45, '#3b2559')
  skyGrad.addColorStop(1, '#1c1538')
  bctx.fillStyle = skyGrad
  bctx.fillRect(0, 0, WORLD_W, GROUND_Y)

  // 2. Дальний силуэт небоскрёбов
  const farBuildings = [
    { x: 0, w: 95, h: 310, col: '#482d66' },
    { x: 85, w: 75, h: 250, col: '#3d2457' },
    { x: 150, w: 120, h: 340, col: '#4e316e' },
    { x: 260, w: 90, h: 270, col: '#382152' },
    { x: 340, w: 140, h: 320, col: '#452b63' },
    { x: 470, w: 110, h: 280, col: '#361f4f' },
    { x: 570, w: 135, h: 350, col: '#462c66' },
    { x: 695, w: 105, h: 295, col: '#351f4d' },
    { x: 790, w: 170, h: 330, col: '#422861' }
  ]
  farBuildings.forEach((b) => {
    bctx.fillStyle = b.col
    bctx.fillRect(b.x, GROUND_Y - b.h, b.w, b.h)
    // Пиксельные светящиеся окна
    bctx.fillStyle = '#e8b87d'
    for (let wy = GROUND_Y - b.h + 18; wy < GROUND_Y - 120; wy += 24) {
      for (let wx = b.x + 12; wx < b.x + b.w - 14; wx += 18) {
        if ((wx + wy) % 3 === 0) {
          bctx.fillRect(wx, wy, 7, 11)
        }
      }
    }
  })

  // 3. Эстакада / мост на среднем плане
  bctx.fillStyle = '#2d1c47'
  bctx.fillRect(0, 275, WORLD_W, 24)
  bctx.fillStyle = '#472f6b'
  bctx.fillRect(0, 272, WORLD_W, 5)
  for (let px = 40; px < WORLD_W; px += 125) {
    bctx.fillStyle = '#26173d'
    bctx.fillRect(px, 299, 26, GROUND_Y - 299)
  }

  // 4. Вертикальный баннер слева на здании
  bctx.fillStyle = '#1b1429'
  bctx.fillRect(92, 138, 60, 118)
  bctx.strokeStyle = '#7c6a9e'
  bctx.lineWidth = 2
  bctx.strokeRect(92, 138, 60, 118)
  bctx.fillStyle = '#8b9bb4'
  bctx.fillRect(96, 142, 52, 110)
  bctx.fillStyle = '#14101d'
  bctx.fillRect(114, 175, 16, 44)
  bctx.fillRect(115, 165, 4, 10)
  bctx.fillRect(125, 165, 4, 10)
  bctx.fillStyle = '#e63946'
  bctx.fillRect(113, 184, 18, 5)

  // 5. Дорожный указатель над эстакадой
  bctx.fillStyle = '#24524a'
  bctx.fillRect(190, 154, 152, 68)
  bctx.strokeStyle = '#9bc4bc'
  bctx.lineWidth = 2
  bctx.strokeRect(190, 154, 152, 68)
  bctx.fillStyle = '#dce8e6'
  bctx.fillRect(262, 166, 6, 46)
  bctx.beginPath()
  bctx.moveTo(265, 159)
  bctx.lineTo(256, 170)
  bctx.lineTo(274, 170)
  bctx.fill()
  bctx.fillRect(268, 178, 18, 5)
  bctx.fillStyle = '#c9b438'
  bctx.fillRect(276, 190, 54, 14)

  // 6. Нижний рекламный щит под мостом
  bctx.fillStyle = '#6da3c7'
  bctx.fillRect(184, 316, 124, 52)
  bctx.strokeStyle = '#231936'
  bctx.lineWidth = 3
  bctx.strokeRect(184, 316, 124, 52)
  bctx.fillStyle = '#e07a8c'
  bctx.fillRect(228, 326, 22, 38)
  bctx.fillStyle = '#14101d'
  bctx.fillRect(256, 322, 34, 42)
  bctx.fillStyle = '#fff'
  bctx.fillRect(264, 330, 6, 6)

  // 7. Светофор с зелёным человечком слева
  bctx.fillStyle = '#15111f'
  bctx.fillRect(72, 355, 6, GROUND_Y - 355)
  bctx.fillStyle = '#d99b26'
  bctx.fillRect(58, 358, 22, 34)
  bctx.fillStyle = '#111614'
  bctx.fillRect(82, 360, 36, 30)
  bctx.strokeStyle = '#d99b26'
  bctx.lineWidth = 2
  bctx.strokeRect(82, 360, 36, 30)
  bctx.fillStyle = '#2ec456'
  bctx.fillRect(98, 366, 5, 5)
  bctx.fillRect(96, 372, 8, 9)
  bctx.fillRect(94, 381, 4, 6)
  bctx.fillRect(102, 381, 4, 6)

  // 8. Уличные фонари вдоль тротуара
  const lampPositions = [148, 378, 822]
  lampPositions.forEach((lx) => {
    bctx.fillStyle = '#120e1c'
    bctx.fillRect(lx - 2, 348, 4, GROUND_Y - 348)
    bctx.fillRect(lx - 12, 348, 24, 3)
    bctx.fillStyle = 'rgba(255, 224, 130, 0.25)'
    bctx.beginPath()
    bctx.arc(lx - 11, 346, 11, 0, Math.PI * 2)
    bctx.arc(lx + 11, 346, 11, 0, Math.PI * 2)
    bctx.fill()
    bctx.fillStyle = '#ffe58f'
    bctx.fillRect(lx - 13, 343, 5, 5)
    bctx.fillRect(lx + 9, 343, 5, 5)
  })

  // 9. Асфальт и пешеходный переход («зебра»)
  bctx.fillStyle = '#1d2233'
  bctx.fillRect(0, GROUND_Y - 14, WORLD_W, WORLD_H - (GROUND_Y - 14))
  bctx.fillStyle = '#8e99b5'
  for (let zx = -10; zx < WORLD_W + 20; zx += 34) {
    bctx.beginPath()
    bctx.moveTo(zx, GROUND_Y - 6)
    bctx.lineTo(zx + 18, GROUND_Y - 6)
    bctx.lineTo(zx + 12, GROUND_Y + 26)
    bctx.lineTo(zx - 6, GROUND_Y + 26)
    bctx.closePath()
    bctx.fill()
  }
  bctx.fillStyle = '#10131f'
  bctx.fillRect(0, GROUND_Y + 26, WORLD_W, WORLD_H - (GROUND_Y + 26))

  return off
}
