<template>
  <section
    id="inicio"
    class="
      relative w-full overflow-hidden z-0
      h-[80vh] min-h-[520px]
      sm:h-screen
    "
    aria-label="Banner principal"
  >
    <!-- Vídeo background -->
    <video
      class="absolute inset-0 w-full h-full object-cover"
      autoplay
      muted
      loop
      playsinline
      preload="metadata"
      aria-hidden="true"
    >
      <source src="/videos/banner-2.mp4" type="video/mp4" />
      Seu navegador não suporta vídeos em HTML5.
    </video>

    <!-- Overlay para contraste -->
    <div
      class="absolute inset-0 bg-dark/60"
      aria-hidden="true"
    ></div>
  </section>
</template>
    