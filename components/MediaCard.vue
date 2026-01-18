<template>
  <div
    class="
      bg-white
      rounded-2xl
      pt-[60px]
      px-3
      pb-6
      flex
      flex-col
      gap-3
      shadow-sm
      border border-[#27173A33]
    "
  >
    <img
      :src="iconPath"
      alt=""
      class="w-[30px] h-[30px]"
      aria-hidden="true"
    />

    <h3
      class="
        text-[24px]
        font-semibold
        leading-none
        tracking-[-0.05em]
        text-dark
      "
    >
      {{ title }}
    </h3>

    <p
      class="
        text-[20px]
        font-medium
        tracking-[-0.05em]
        text-[#A6A6A6]
      "
    >
      {{ description }}
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true }
})

const iconPath = computed(() => {
  return new URL(`../public/assets/${props.icon}`, import.meta.url).href
})
</script>
