<template>
  <div>
    <!-- HEADER -->
    <header
      class="
        fixed w-full top-0 z-50
        border-b border-white/10
        transition-all duration-300 ease-out
      "
      :class="isScrolled
        ? 'bg-[#27173A]/80 backdrop-blur-md shadow-lg'
        : 'bg-[#27173A]/30'
      "
      role="banner"
    >
      <div class="container mx-auto px-4 py-3 flex items-center">
        <!-- Logo -->
        <a href="#inicio" class="flex items-center">
          <LogoSite />
        </a>

        <!-- Botão mobile -->
        <button
          class="ml-auto md:hidden text-white"
          @click="mobileMenuOpen = true"
          aria-label="Abrir menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <!-- Menu desktop -->
        <nav class="hidden md:flex items-center space-x-8 ml-auto text-sm font-medium text-white">
          <a href="#inicio" class="hover:text-primary">Início</a>
          <a href="#quem-somos" class="hover:text-primary">Quem somos</a>
          <a href="#tipos-de-midia" class="hover:text-primary">Tipos de Mídia</a>
          <a href="#parceiros" class="hover:text-primary">Parceiros</a>
          <a href="#contato" class="hover:text-primary">Contato</a>

          <PrimaryButton>
            <a href="#contato">Solicitar Orçamento</a>
          </PrimaryButton>
        </nav>
      </div>
    </header>

    <!-- OVERLAY (SEPARADO – BUG RESOLVIDO) -->
    <div
      v-if="mobileMenuOpen"
      class="fixed inset-0 z-40 bg-[#27173A]/50 backdrop-blur-md"
      @click="closeMobile"
    />

    <!-- MENU MOBILE -->
    <transition name="slide-right">
      <div
        v-if="mobileMenuOpen"
        class="fixed inset-0 z-50 flex flex-col bg-[#27173A]/95"
        role="dialog"
        aria-modal="true"
      >
        <!-- Header mobile -->
        <div class="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <LogoSite />

          <button class="text-white" @click="closeMobile" aria-label="Fechar menu">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Links -->
        <nav class="flex flex-col px-6 py-8 space-y-6 text-white text-base font-bold">
          <a href="#inicio" @click="closeMobile">Início</a>
          <a href="#quem-somos" @click="closeMobile">Quem somos</a>
          <a href="#tipos-de-midia" @click="closeMobile">Tipos de Mídia</a>
          <a href="#parceiros" @click="closeMobile">Parceiros</a>
          <a href="#contato" @click="closeMobile">Contato</a>

          <PrimaryButton class="mt-4" @click="closeMobile">
            Solicitar Orçamento
          </PrimaryButton>
        </nav>
      </div>
    </transition>

    <!-- CONTEÚDO -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- FOOTER (inalterado) -->
    <footer class="bg-white">
      <div class="py-16">
        <div class="mx-auto max-w-[1100px] px-4 font-montserrat">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div class="space-y-4">
              <LogoSite />
              <p class="text-[20px] text-[#808080]">
                Vantagens que a Internet<br />não substitui.
              </p>
            </div>

            <nav>
              <h3 class="text-[20px] font-semibold text-dark mb-6">Soluções</h3>
              <ul class="space-y-4">
                <li><a href="#" class="text-[#808080] hover:text-primary">Top Sight</a></li>
                <li><a href="#" class="text-[#808080] hover:text-primary">Painel Rodoviário</a></li>
                <li><a href="#" class="text-[#808080] hover:text-primary">Empena</a></li>
                <li><a href="#" class="text-[#808080] hover:text-primary">Front Light</a></li>
              </ul>
            </nav>

            <nav>
              <h3 class="text-[20px] font-semibold text-dark mb-6">Empresa</h3>
              <ul class="space-y-4">
                <li><a href="#quem-somos" class="text-[#808080] hover:text-primary">Quem somos</a></li>
                <li><a href="#contato" class="text-[#808080] hover:text-primary">Mídia Kit</a></li>
                <li><a href="#contato" class="text-[#808080] hover:text-primary">Contato</a></li>
              </ul>
            </nav>
          </div>
        </div>

        <div class="mx-auto max-w-[680px] px-4 mt-16">
          <div class="h-px bg-primary"></div>
        </div>

        <p class="mt-6 text-center text-[20px] text-[#808080]">
          ©2025 OFF Painéis. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const mobileMenuOpen = ref(false)
const isScrolled = ref(false)

const closeMobile = () => {
  mobileMenuOpen.value = false
}

watch(mobileMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

const onScroll = () => {
  isScrolled.value = window.scrollY > 10
}

onMounted(() => {
  window.addEventListener('scroll', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>
