<template>
  <!-- Всплывающая лента событий / достижений (как на скриншотах) -->
  <transition-group name="event" tag="div" class="flex flex-col gap-0.5 mt-1 pl-1">
    <div
      v-for="ev in eventFeed"
      :key="ev.id"
      class="text-base sm:text-2xl leading-tight hud-shadow tracking-wide"
      :class="ev.colorClass"
    >
      +{{ ev.points }} {{ ev.label }}
    </div>
  </transition-group>
</template>

<script setup>
defineProps({
  eventFeed: Array
})
</script>
