<template>
  <section
    id="contato"
    class="w-full py-[66px] scroll-mt-[60px] lg:scroll-mt-[65px]"
    :style="{
      backgroundImage: 'url(/assets/bg-purple.svg)',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }"
  >
    <div class="container">
      <div
        class="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-10
          items-start
        "
      >
        <!-- COLUNA ESQUERDA -->
        <div>
          <!-- Título -->
          <h2
            class="
              text-primary
              font-bold
              text-[32px]
              lg:text-[40px]
              leading-none
              tracking-[-0.05em]
              mb-4
            "
          >
            Chame nosso time comercial e dê o próximo passo!
          </h2>

          <!-- Descrição -->
          <p
            class="
              text-[#A6A6A6]
              font-medium
              text-[16px]
              lg:text-[20px]
              leading-none
              tracking-[-0.05em]
              mb-10
              max-w-lg
            "
          >
            Tire sua marca do comum e coloque ela diante de milhões
            de potenciais clientes.
          </p>

          <!-- Cards de contato -->
          <div class="flex flex-col gap-4">
            <!-- Telefone -->
            <ContactItem
              icon="/assets/telefone.svg"
              title="Telefone / WhatsApp"
              value="(00) 00000-0000"
            />

            <!-- Email -->
            <ContactItem
              icon="/assets/email.svg"
              title="Email"
              value="comercial@offpaineis.com.br"
            />

            <!-- Instagram -->
            <ContactItem
              icon="/assets/insta.svg"
              title="Instagram"
              value="@offpaineis"
            />
          </div>
        </div>

        <!-- COLUNA DIREITA (placeholder) -->
        <div class="flex items-center justify-center">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
</template>
