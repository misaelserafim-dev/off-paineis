<template>
  <section
    class="w-full bg-no-repeat bg-cover bg-center py-[112px] -mt-1-40 md:-mt-10"
    style="background-image: url('/assets/bg-orange.svg')"
  >
    <div class="container">
      <div class="flex flex-col lg:flex-row items-center gap-10">
        <!-- Lado esquerdo -->
        <div class="flex-1 text-center">
          <!-- Título branco -->
          <TituloPrimary class="text-white uppercase" color="white" animate>
            TODO MUNDO OLHA!
          </TituloPrimary>

          <!-- Título normal -->
          <TituloPrimary class="uppercase mt-4" animate>
            inclusive 
          </TituloPrimary>
          <TituloPrimary class="uppercase mt-4" size="md">
             você agora
          </TituloPrimary>
        </div>

        <!-- Card direito -->
        <div
          class="flex-1 bg-white rounded-[25px]
                 px-[30px] py-[40px]"
        >
          <p class="font-medium  
                text-[18px] md:text-[24px]
                leading-snug text-[#808080]">
            Especialista em mídia off-line, oferecendo diversos painéis em rodovias,
            avenidas e pontos urbanos de alto tráfego.
            <br /><br />
            Planejamos juntos a melhor estratégia, escolhendo os locais mais eficazes
            e alinhados com o seu público para garantir
            <strong class="text-primary font-semibold">
              impacto real.
            </strong>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
