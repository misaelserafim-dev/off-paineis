<template>
  <Swiper
    :space-between="30"
    :pagination="{
      clickable: true,
    }"
    :breakpoints="{
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    }"
    :modules="[Pagination]"
    class="offers-swiper "
  >
    <SwiperSlide v-for="item in items" :key="item.id">
      <div class="bg-white rounded-[20px] overflow-hidden border border-[#27173A33]">
        <!-- Imagem -->
        <div class="relative h-[210px] bg-[#A5A5A5] overflow-hidden">
          <!-- ID -->
          <span
            class="absolute top-4 right-2 text-dark text-[14px] font-medium"
          >
            {{ item.code }}
          </span>

          <img
            v-if="item.image"
            :src="item.image"
            alt=""
            class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        <!-- Conteúdo -->
        <div class="p-[10px]">
          <!-- Tag -->
          <span class="block text-[#A6A6A6] text-[15px] font-medium">
            {{ item.tag }}
          </span>

          <!-- Preços -->
        <div class="mt-2">
            <!-- DE + preço antigo -->
            <div class="flex items-start gap-1 mb-3">
                <span class="text-dark text-[12px] font-medium leading-none">
                DE
                </span>
                <span class="text-dark text-[20px] font-semibold through leading-none">
                {{ item.oldPrice }}
                </span>
            </div>

            <!-- POR + preço atual -->
            <div class="mt-1 flex justify-end mb-3">
                <div
                class="flex items-start gap-1
                        bg-primary rounded-md px-3 py-1"
                >
                    <!-- POR -->
                    <span class="text-[12px] font-medium text-white leading-none">
                        POR
                    </span>

                    <!-- Preço -->
                    <span
                        class="text-white text-[26px] font-semibold
                            leading-none tracking-[-0.05em]"
                    >
                        {{ item.price }}
                    </span>
                </div>
            </div>
        </div>


          <!-- Endereço -->
        <p class="mt-2 flex items-start gap-1 text-[#A6A6A6] text-[16px] font-medium">
            <img
                src="@/public/assets/pin.svg"
                alt="Localização"
                class="w-4 h-4 mt-[2px]"
            />
            <span>
                {{ item.address }}
            </span>
        </p>

        </div>
      </div>
    </SwiperSlide>
  </Swiper>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'

const items = [
  {
    id: 1,
    code: 'ID2036',
    image: null,
    tag: 'Top Sight',
    oldPrice: 'R$ 4.000,00',
    price: 'R$ 2.500,00',
    address: 'Rua Monte Belo 42, Blumenau',
  },
  {
    id: 2,
    code: 'ID2036',
    image: null,
    tag: 'Top Sight',
    oldPrice: 'R$ 4.000,00',
    price: 'R$ 2.200,00',
    address: 'Av. Paraíso 12, Blumenau',
  },
  {
    id: 3,
    code: 'ID2036',
    image: null,
    tag: 'Top Sight',
    oldPrice: 'R$ 4.000,00',
    price: 'R$ 3.800,00',
    address: 'BR 101 KM 20',
  },
  {
    id: 4,
    code: 'ID2036',
    image: null,
    tag: 'Top Sight',
    oldPrice: 'R$ 4.000,00',
    price: 'R$ 3.800,00',
    address: 'BR 101 KM 20',
  },
]
</script>


<style>
  .swiper-pagination  {
    position: relative;
    margin-top: 40px;
  }

  .swiper-pagination-bullet-active {
    background: #F08116;
  }

  .through::after {
    background: #f08116;
    width: 112%;
    height: 3px;
    content: '';
    position: absolute;
    left: -6%;
    top: 8px;
    z-index: 1;
    transform: rotate(-8deg);
  }
  .through {
    position: relative;
  }

</style>