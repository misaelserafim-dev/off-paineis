<template>
  <section id="tipos-de-midia"
    class="w-full bg-cover bg-center bg-no-repeat scroll-mt-[60px] lg:scroll-mt-[65px]"
    style="background-image: url('./assets/bg-gray.svg')"
  >
    <div
      class="
        max-w-7xl
        mx-auto
        flex
        flex-col
        items-center
        px-4
        sm:px-6
        pt-8
        sm:pt-[33px]
        pb-16
        sm:pb-[88px]
      "
    >
      <!-- Título -->
      <TituloPrimary class="mb-3 sm:mb-10" animate>
        Tipos de Mídia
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
          mb-8
          sm:mb-[50px]
          max-w-xl
        "
      >
        Cobertura completa para a sua marca alcançar o público certo!
      </p>

      <!-- Cards -->
      <div
        class="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-4
          sm:gap-6
          w-full
        "
      >
        <MediaCard
          icon="predio.svg"
          title="Empena Estática"
          description="Ganhe destaque nas grandes Avenidas"
        />

        <MediaCard
          icon="luz.svg"
          title="Front Light"
          description="Mais brilho para sua mensagem alcançar mais pessoas"
        />

        <MediaCard
          icon="caminho.svg"
          title="Painel Rodoviário"
          description="Presença em rotas de alto fluxo"
        />

        <MediaCard
          icon="pessoas.svg"
          title="Top Sight"
          description="Visibilidade para alcançar grandes públicos"
        />
      </div>
    </div>
  </section>
</template>
