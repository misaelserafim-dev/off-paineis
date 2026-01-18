<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-[1000] flex items-center justify-center"
    >
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-red/60"
        @click="close"
      />

      <!-- Modal -->
      <div
        class="
          relative
          z-10
          bg-white
          overflow-auto
          border border-[#27173A33]
          p-1
        "
      >
        <button
          class="absolute top-4 right-4 text-[red] text-xl"
          @click="close"
        >
          ✕
        </button>

        <slot />
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { watch, onUnmounted } from 'vue'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const close = () => emit('close')

const handleEsc = (e: KeyboardEvent) => {
  if (e.key === 'Escape') close()
}

watch(
  () => props.open,
  (val) => {
    document.body.style.overflow = val ? 'hidden' : ''
    if (val) window.addEventListener('keydown', handleEsc)
    else window.removeEventListener('keydown', handleEsc)
  }
)

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', handleEsc)
})
</script>
