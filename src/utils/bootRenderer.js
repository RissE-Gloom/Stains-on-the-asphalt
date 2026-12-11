export function drawBoot(ctx, boot, isForeground, GROUND_Y) {
  const groundContactY = GROUND_Y + 12
  const liftOffset = boot.lift * 165
  const soleY = groundContactY - liftOffset

  ctx.save()
  ctx.translate(boot.x, soleY)
  ctx.rotate(boot.angle)

  // Лёгкое затемнение дальнего сапога для глубины сцены
  const mainColor = isForeground ? '#242329' : '#1b1a20'
  const shadeColor = isForeground ? '#16151a' : '#100f14'
  const soleColor = isForeground ? '#121116' : '#0b0a0e'

  // Штанина уходящая вверх за край экрана
  ctx.fillStyle = mainColor
  ctx.strokeStyle = '#05040a'
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.moveTo(-42, -520)
  ctx.lineTo(76, -520)
  ctx.lineTo(72, -310)
  ctx.lineTo(-48, -310)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Голенище сапога
  ctx.fillStyle = mainColor
  ctx.beginPath()
  ctx.moveTo(-54, -325)
  ctx.quadraticCurveTo(10, -335, 78, -332)
  ctx.lineTo(68, -145)
  ctx.quadraticCurveTo(85, -80, 74, -22)
  ctx.lineTo(-22, -22)
  // Подъём стопы и носок сапога (смотрит влево)
  ctx.quadraticCurveTo(-72, -22, -135, -34)
  ctx.quadraticCurveTo(-162, -42, -156, -68)
  ctx.quadraticCurveTo(-148, -94, -95, -122)
  ctx.quadraticCurveTo(-56, -146, -46, -210)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Внутренняя складка и тень на голенище
  ctx.fillStyle = shadeColor
  ctx.beginPath()
  ctx.moveTo(22, -320)
  ctx.lineTo(66, -320)
  ctx.lineTo(58, -145)
  ctx.quadraticCurveTo(66, -80, 58, -28)
  ctx.lineTo(18, -28)
  ctx.quadraticCurveTo(32, -135, 22, -320)
  ctx.closePath()
  ctx.fill()

  // Линия сгиба щиколотки
  ctx.beginPath()
  ctx.moveTo(-24, -155)
  ctx.quadraticCurveTo(8, -172, 34, -184)
  ctx.strokeStyle = '#05040a'
  ctx.lineWidth = 4
  ctx.stroke()

  // Массивная подошва и каблук
  ctx.fillStyle = soleColor
  ctx.beginPath()
  // Носочная часть подошвы
  ctx.moveTo(-154, -44)
  ctx.quadraticCurveTo(-156, -12, -122, -6)
  ctx.lineTo(-28, -4)
  // Выемка перед каблуком
  ctx.lineTo(-18, -16)
  ctx.lineTo(6, -16)
  // Каблук
  ctx.lineTo(12, -4)
  ctx.lineTo(72, -6)
  ctx.quadraticCurveTo(80, -14, 74, -28)
  ctx.lineTo(4, -28)
  ctx.lineTo(-26, -24)
  ctx.quadraticCurveTo(-95, -24, -154, -44)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Декоративный ремешок и белые ромбовидные пряжки у верха сапога
  ctx.strokeStyle = '#05040a'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(14, -296)
  ctx.lineTo(54, -296)
  ctx.stroke()

  const drawDiamond = (dx, dy) => {
    ctx.fillStyle = '#dcd7e8'
    ctx.strokeStyle = '#05040a'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(dx, dy - 10)
    ctx.lineTo(dx + 8, dy)
    ctx.lineTo(dx, dy + 10)
    ctx.lineTo(dx - 8, dy)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
  drawDiamond(12, -295)
  drawDiamond(54, -296)

  // Следы контакта на носке/подошве
  boot.scuffs.forEach((s) => {
    ctx.fillStyle = '#08060d'
    ctx.beginPath()
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
    ctx.fill()
  })

  ctx.restore()
}
