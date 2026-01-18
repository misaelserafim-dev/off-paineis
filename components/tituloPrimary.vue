<template>
  <h2
    ref="target"
    :class="[
      baseClasses,
      colorClass,
      sizeClass,
      animate
        ? (isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-20')
        : ''
    ]"
  >
    <slot />
  </h2>
</template>

<script setup lang="ts">
import { useReveal } from '@/utils/useReveal'

const props = defineProps<{
  color?: 'dark' | 'white'
  size?: 'lg' | 'md'
  animate?: boolean
}>()

const { target, isVisible } = useReveal()

const baseClasses =
  'font-bold leading-none tracking-[-0.05em] transition-all duration-700 ease-out'

const colorClass =
  props.color === 'white'
    ? 'text-white'
    : 'text-dark'

const sizeClass =
  props.size === 'md'
    ? 'text-[24px] sm:text-[48px]'
    : 'text-[32px] sm:text-[64px]'
</script>
