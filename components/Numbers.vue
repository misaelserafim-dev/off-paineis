<template>
  <section ref="sectionRef" class="w-full">
    <div class="container">
      <div
        class="
          flex items-center
          gap-[30px]
          overflow-x-auto flex-nowrap
          md:overflow-visible md:justify-between
          md:max-w-4xl mx-auto
        "
      >
        <!-- Item -->
        <div class="shrink-0 w-[80%] md:w-auto">
          <p
            class="
              font-montserrat font-bold
              text-[64px] leading-none
              text-primary
            "
          >
            {{ impactCount }}+
          </p>

          <span
            class="
              block
              text-white
              text-[30px]
              font-semibold
              leading-tight
            "
          >
            Impactados Mensalmente
          </span>
        </div>

        <!-- Item -->
        <div class="shrink-0 w-full md:w-auto">
          <p
            class="
              font-montserrat font-bold
              text-[64px] leading-none
              text-primary
            "
          >
            {{ yearsCount }}+
          </p>

          <span
            class="
              block
              text-white
              text-[30px]
              font-semibold
              leading-tight
            "
          >
            Anos no Mercado
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const sectionRef = ref<HTMLElement | null>(null)

const impactCount = ref(0)
const yearsCount = ref(0)

const IMPACT_TARGET = 1200
const YEARS_TARGET = 5

let hasAnimated = false
let observer: IntersectionObserver

function animateCount(
  target: number,
  output: { value: number },
  duration = 1200
) {
  const start = performance.now()

  function update(now: number) {
    const progress = Math.min((now - start) / duration, 1)
    output.value = Math.floor(progress * target)

    if (progress < 1) {
      requestAnimationFrame(update)
    }
  }

  requestAnimationFrame(update)
}

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting && !hasAnimated) {
        hasAnimated = true

        animateCount(IMPACT_TARGET, impactCount, 1400)
        animateCount(YEARS_TARGET, yearsCount, 800)

        observer.disconnect()
      }
    },
    { threshold: 0.4 }
  )

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<style>
  ::-webkit-scrollbar {
    display: none;
  }
</style>