<template>
  <button
    type="button"
    @click="$emit('open')"
    class="
      bg-white
      rounded-[25px]
      border
      border-[#27173A33]
      overflow-hidden
      flex
      items-center
      justify-center
      h-[140px]
      sm:h-[160px]
      w-full
      transition
      hover:scale-[1.02]
    "
  >
    <img
      :src="image"
      :alt="alt"
      class="h-[100%] w-[100%] object-cover"
    />
  </button>
</template>

<script setup lang="ts">
defineProps<{
  image: string
  alt?: string
}>()

defineEmits<{
  (e: 'open'): void
}>()
</script>