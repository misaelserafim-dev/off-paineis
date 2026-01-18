<template>
  <section
    ref="target"
    id="quem-somos"
    class="pt-[56px] pb-[77px] scroll-mt-[60px] lg:scroll-mt-[65px]"
  >
    <div class="container">
      <div class="mx-auto max-w-[980px] flex flex-col items-center">

        <!-- Título -->
        <div
          class="
            max-w-[640px]
            mx-auto
            border-t-2 border-b-2 border-primary
            py-[30px]
            text-center
            pl-1 pr-1
            md:pl-[60px] md:pr-[60px]
          "
        >
          <tituloSecondary>
            Por que Mídia OFF-line?
          </tituloSecondary>
        </div>

        <!-- Lista -->
        <div class="mt-[46px] space-y-[80px] w-full">

          <!-- Item 1 -->
          <div
            :class="[
              baseItemClass,
              isVisible && 'opacity-100 translate-y-0 delay-[0ms]'
            ]"
          >
            <div class="flex justify-center md:justify-start shrink-0 md:mr-[32px]">
              <img src="@/public/assets/olho.svg" alt="" class="w-8 h-8" />
            </div>

            <h4 class="mt-4 md:mt-0 text-dark text-[24px] md:text-[30px] font-semibold leading-none md:mr-[80px]">
              Mais Visibilidade
            </h4>

            <p class="mt-2 md:mt-0 text-[#808080] text-[18px] md:text-[24px] font-medium leading-snug">
              Anúncios com alcance 24/7
            </p>
          </div>

          <!-- Item 2 -->
          <div
            :class="[
              baseItemClass,
              isVisible && 'opacity-100 translate-y-0 delay-[150ms]'
            ]"
          >
            <div class="flex justify-center md:justify-start shrink-0 md:mr-[32px]">
              <img src="@/public/assets/celular.svg" alt="" class="w-8 h-8" />
            </div>

            <h4 class="mt-4 md:mt-0 text-dark text-[24px] md:text-[30px] font-semibold leading-none md:mr-[80px]">
              Menos Concorrência
            </h4>

            <p class="mt-2 md:mt-0 text-[#808080] text-[18px] md:text-[24px] font-medium leading-snug">
              Destaque em locais estratégicos sem saturação digital
            </p>
          </div>

          <!-- Item 3 -->
          <div
            :class="[
              baseItemClass,
              isVisible && 'opacity-100 translate-y-0 delay-[300ms]'
            ]"
          >
            <div class="flex justify-center md:justify-start shrink-0 md:mr-[32px]">
              <img src="@/public/assets/grafico.svg" alt="" class="w-8 h-8" />
            </div>

            <h4 class="mt-4 md:mt-0 text-dark text-[24px] md:text-[30px] font-semibold leading-none md:mr-[80px]">
              Resultados Reais
            </h4>

            <p class="mt-2 md:mt-0 text-[#808080] text-[18px] md:text-[24px] font-medium leading-snug">
              Quem vê sua marca todo dia na rua, lembra dela na hora de comprar
            </p>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '@/utils/useReveal'

const { target, isVisible } = useReveal({ threshold: 0.8 })

const baseItemClass = `
  grid
  grid-cols-1
  md:grid-cols-[auto_1fr_1fr]
  items-start
  text-center md:text-left
  opacity-0
  translate-y-6
  transition-all
  duration-700
  ease-out
`
</script>