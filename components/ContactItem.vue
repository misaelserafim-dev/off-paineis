<template>
  <div
    class="
      flex
      gap-4
      rounded-[20px]
      py-2
    "
  >
    <!-- Ícone -->
    <img
      :src="icon"
      :alt="title"
      class="w-[20px] h-[20px]"
    />

    <!-- Texto -->
    <div>
      <p
        class="
          text-white
          font-medium
          text-[18px]
          lg:text-[20px]
          leading-none
          tracking-[-0.05em]
          mb-2
        "
      >
        {{ title }}
      </p>

      <span
        class="
            block
            text-[#A6A6A6]
            font-medium
            text-[18px]
            lg:text-[20px]
            leading-none
            tracking-[-0.05em]
        "
      >
        {{ value }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
    defineProps<{
    icon: string
    title: string
    value: string
    }>()
</script>
