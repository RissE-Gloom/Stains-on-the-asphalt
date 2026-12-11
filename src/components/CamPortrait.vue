<template>
  <svg viewBox="0 0 200 200" class="w-full h-full">
    <!-- Фоновая виньетка в камере -->
    <defs>
      <radialGradient id="camGlow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" :stop-color="camExpression === 'ecstatic' ? '#5e2b6d' : (camExpression === 'intense' ? '#1a1026' : '#3b285c')" />
        <stop offset="100%" stop-color="#120b1f" />
      </radialGradient>
    </defs>
    <rect width="200" height="200" fill="url(#camGlow)" />

    <!-- Воротник и плечи -->
    <path d="M35 200 L55 158 L145 158 L168 200 Z" fill="#181624" stroke="#05040a" stroke-width="5"/>
    <path d="M68 158 L100 186 L132 158 L125 145 L75 145 Z" fill="#2b9eb3" stroke="#05040a" stroke-width="4"/>
    <path d="M84 140 L84 166 L100 176 L116 166 L116 140 Z" fill="#e6cfc5" stroke="#05040a" stroke-width="4"/>

    <!-- Задние пряди волос -->
    <path d="M32 135 C22 90 36 30 100 24 C164 30 182 88 172 138 C164 125 156 122 150 132 C154 102 142 62 100 62 C58 62 46 102 50 132 C44 122 36 125 32 135 Z" fill="#1f2429" stroke="#05040a" stroke-width="5" stroke-linejoin="round"/>

    <!-- Голова / лицо -->
    <path d="M52 76 C50 116 66 146 96 154 C126 148 148 122 150 78 C150 48 128 36 100 36 C72 36 52 50 52 76 Z" fill="#f3dfd8" stroke="#05040a" stroke-width="5"/>

    <!-- Тень на верхней части лица при состоянии intense (как на 6-м скрине) -->
    <path
      v-if="camExpression === 'intense'"
      d="M52 76 C52 50 72 36 100 36 C128 36 150 48 150 78 L147 98 C122 92 78 92 53 98 Z"
      fill="#2a1d36"
      opacity="0.55"
    />

    <!-- Румянец при ecstatic (как на 5-м скрине) -->
    <g v-if="camExpression === 'ecstatic'" opacity="0.78">
      <ellipse cx="70" cy="112" rx="15" ry="8" fill="#ff5d8f" />
      <ellipse cx="128" cy="112" rx="15" ry="8" fill="#ff5d8f" />
      <path d="M62 115 L67 109 M69 116 L74 110 M121 115 L126 109 M128 116 L133 110" stroke="#c9184a" stroke-width="2.5" stroke-linecap="round"/>
    </g>

    <!-- ГЛАЗА И БРОВИ В ЗАВИСИМОСТИ ОТ ЭМОЦИИ -->
    <!-- 1. Базовая ухмылка (smug) -->
    <g v-if="camExpression === 'smug'">
      <!-- Брови -->
      <path d="M62 78 Q75 73 87 80" fill="none" stroke="#05040a" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M113 80 Q126 73 140 78" fill="none" stroke="#05040a" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Левый глаз -->
      <ellipse cx="74" cy="91" rx="11" ry="8" fill="#ffffff" stroke="#05040a" stroke-width="3"/>
      <circle cx="72" cy="91" r="5" fill="#2b2d38"/>
      <circle cx="70" cy="89" r="1.8" fill="#ffffff"/>
      <path d="M61 87 Q74 82 87 88" fill="none" stroke="#05040a" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Правый глаз -->
      <ellipse cx="126" cy="91" rx="11" ry="8" fill="#ffffff" stroke="#05040a" stroke-width="3"/>
      <circle cx="123" cy="91" r="5" fill="#2b2d38"/>
      <circle cx="121" cy="89" r="1.8" fill="#ffffff"/>
      <path d="M113 88 Q126 82 141 87" fill="none" stroke="#05040a" stroke-width="4.5" stroke-linecap="round"/>
    </g>

    <!-- 2. Восторг / азарт с закрытыми от удовольствия глазами (ecstatic — скрин 5) -->
    <g v-else-if="camExpression === 'ecstatic'">
      <path d="M63 75 Q75 68 86 76" fill="none" stroke="#05040a" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M114 76 Q126 68 139 75" fill="none" stroke="#05040a" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M62 93 Q74 80 86 93" fill="none" stroke="#05040a" stroke-width="5" stroke-linecap="round"/>
      <path d="M114 93 Q127 80 140 93" fill="none" stroke="#05040a" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- 3. Напряжённый/мрачный взгляд (intense — скрин 6) -->
    <g v-else>
      <path d="M63 82 L87 86" fill="none" stroke="#05040a" stroke-width="4" stroke-linecap="round"/>
      <path d="M113 86 L139 81" fill="none" stroke="#05040a" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="126" cy="93" rx="11" ry="7" fill="#ffffff" stroke="#05040a" stroke-width="3"/>
      <circle cx="124" cy="93" r="4" fill="#181920"/>
      <path d="M113 89 L140 88" stroke="#05040a" stroke-width="4.5"/>
    </g>

    <!-- Монокль (с бликом в intense состоянии, как на 6-м скрине) -->
    <g>
      <circle
        cx="73"
        cy="93"
        r="14"
        :fill="camExpression === 'intense' ? '#e8eef5' : 'rgba(220, 240, 255, 0.14)'"
        :fill-opacity="camExpression === 'intense' ? '0.92' : '1'"
        stroke="#05040a"
        stroke-width="3"
      />
      <path v-if="camExpression !== 'intense'" d="M65 86 L72 93" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
    </g>

    <!-- Нос -->
    <path d="M97 96 L91 112 L99 114" fill="none" stroke="#05040a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Рот -->
    <g v-if="camExpression === 'ecstatic'">
      <path d="M84 126 Q100 144 116 125 Z" fill="#9e2a47" stroke="#05040a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M89 133 Q100 141 111 133" fill="#ff758f"/>
    </g>
    <g v-else>
      <path d="M83 128 Q99 136 116 125" fill="none" stroke="#05040a" stroke-width="4" stroke-linecap="round"/>
      <path d="M88 131 Q99 135 111 129" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
    </g>

    <!-- Передние пряди волос и шапка/берет сверху -->
    <path d="M44 74 C44 35 76 18 112 20 C148 22 168 44 168 78 C156 64 146 58 136 68 C134 52 122 44 110 46 C105 64 98 76 90 84 C91 66 88 52 80 48 C68 56 58 66 44 74 Z" fill="#23292e" stroke="#05040a" stroke-width="5" stroke-linejoin="round"/>
    <!-- Головной убор сверху -->
    <path d="M36 42 C55 12 145 10 172 38 C154 44 65 45 36 42 Z" fill="#171a1f" stroke="#05040a" stroke-width="5"/>

    <!-- Жёлтые звёздочки в углу при высоком комбо/эмоции (как на 5-м скрине) -->
    <g v-if="camExpression === 'ecstatic' || combo >= 15">
      <polygon points="24,142 27,149 34,149 28,154 30,161 24,156 18,161 20,154 14,149 21,149" fill="#ffd60a" stroke="#05040a" stroke-width="2"/>
      <polygon points="22,168 24,173 29,173 25,176 26,181 22,178 18,181 19,176 15,173 20,173" fill="#ffd60a" stroke="#05040a" stroke-width="2"/>
    </g>
  </svg>
</template>

<script setup>
defineProps({
  camExpression: String,
  combo: Number
})
</script>
