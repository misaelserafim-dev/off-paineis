<template>
  <h2
    ref="target"
    class="
      relative
      text-primary
      font-bold
      text-[40px]
      leading-none
      tracking-[-0.05em]
      text-center
      overflow-hidden
    "
  >
    <!-- Texto -->
    <span
      class="
        inline-block
        will-change-transform
        transition-all
        duration-[900ms]
        ease-out
      "
      :class="isVisible
        ? 'opacity-100 translate-y-0 clip-visible'
        : 'opacity-0 translate-y-6 clip-hidden'"
    >
      <slot />
    </span>

    <!-- Underline -->
    <span
      class="
        absolute
        left-1/2
        -translate-x-1/2
        -bottom-3
        h-[3px]
        bg-primary
        origin-left
        transition-all
        duration-700
        ease-out
      "
      :class="isVisible
        ? 'scale-x-100 opacity-100 delay-200'
        : 'scale-x-0 opacity-0'"
    />
  </h2>
</template>

<script setup lang="ts">
import { useReveal } from '@/utils/useReveal'

const { target, isVisible } = useReveal({ threshold: 0.4 })
</script>

<style scoped>
/* Reveal real do texto (muito mais suave que width/ch) */
.clip-hidden {
  clip-path: inset(0 100% 0 0);
}

.clip-visible {
  clip-path: inset(0 0 0 0);
}
</style>
