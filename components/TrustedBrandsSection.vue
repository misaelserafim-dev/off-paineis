<template>
  <section id="parceiros" class="w-full bg-white scroll-mt-[60px] lg:scroll-mt-[65px]">
    <div
      class="
        max-w-7xl
        mx-auto
        flex
        flex-col
        items-center
        px-4
        sm:px-6
        pt-10
        sm:pt-[40px]
        pb-16
        sm:pb-[80px]
      "
    >
      <!-- Título -->
      <TituloPrimary class="mb-3 sm:mb-10 text-center" animate>
        Já Conhecem Nosso Trabalho
      </TituloPrimary>

      <!-- Descrição -->
      <p
        class="
          text-black
          text-center
          font-semibold
          text-base
          sm:text-[20px]
          leading-none
          tracking-[-0.05em]
          mb-10
          sm:mb-[50px]
          max-w-2xl
        "
      >
        Marcas que confiam em nossa expertise para amplificar sua presença
      </p>

      <!-- Grid -->
      <div
        class="
          grid
          grid-cols-2
          sm:grid-cols-3
          lg:grid-cols-4
          gap-[30px]
          w-full
        "
      >
        <BrandCard
          v-for="brand in brands"
          :key="brand.id"
          :image="brand.image"
          :alt="brand.name"
          @open="openModal(brand)"
        />
      </div>
    </div>
  </section>

  <BaseModal :open="isOpen" @close="isOpen = false">
    <div class="flex flex-col items-center text-center">
        <img
        :src="activeBrand?.image"
        :alt="activeBrand?.name"
        class="max-h-[500px] object-contain "
        />

    </div>
    </BaseModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const activeBrand = ref<any>(null)
const isOpen = ref(false)

const openModal = (brand: any) => {
  activeBrand.value = brand
  isOpen.value = true
}

const brands = [
  { id: 1, name: 'Marca 1', image: '/images/img-teste.jpg' },
  { id: 2, name: 'Marca 2', image: '/images/img-teste.jpg' },
  { id: 3, name: 'Marca 3', image: '/images/img-teste.jpg' },
  { id: 4, name: 'Marca 4', image: '/images/img-teste.jpg' },
  { id: 5, name: 'Marca 5', image: '/images/img-teste.jpg' },
  { id: 6, name: 'Marca 6', image: '/images/img-teste.jpg' },
  { id: 7, name: 'Marca 7', image: '/images/img-teste.jpg' },
  { id: 8, name: 'Marca 8', image: '/images/img-teste.jpg' },
]

</script>
