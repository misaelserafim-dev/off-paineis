<template>
   <div class="relative -mt-60 md:-mt-60 -mb-20 md:-mb-10">
        <section class="md:mb-20 mb-10">
            <Numbers />
        </section>

        <section class="container relative">
            <div
                class="bg-[#F9F9F9] rounded-[25px]
                px-4 pt-6 pb-8
                md:px-[50px] md:pt-[50px] md:pb-[66px]
                max-w-[1080px] mx-auto
                border border-[#27173A33]"
            >
            <!-- Título -->
            <TituloPrimary class="text-center" animate>
                Ofertas Imperdíveis
            </TituloPrimary>

            <!-- Descrição -->
            <p class="mt-4 text-black text-[16px] font-semibold text-center">
                Formatos em mídia off-line com condições diferenciadas para fechar agora!
            </p>

            <!-- Carrossel -->
            <div class="mt-10">
            <OffersCarousel />
            </div>
        </div>
    </section>
   </div>
</template>

<script setup lang="ts">
</script>
