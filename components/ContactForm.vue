<script setup lang="ts">
import { reactive, ref } from 'vue'

/* ------------------------
  STATE
------------------------ */
const form = reactive({
  name: '',
  email: '',
  company: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  company: '',
  message: '',
})

const isLoading = ref(false)

/* ------------------------
  VALIDATION
------------------------ */
function validate() {
  let valid = true

  // limpa erros
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })

  if (!form.name.trim()) {
    errors.name = 'Informe seu nome'
    valid = false
  }

  if (!form.email.trim()) {
    errors.email = 'Informe seu email'
    valid = false
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Email inválido'
    valid = false
  }

  if (!form.company.trim()) {
    errors.company = 'Informe a empresa'
    valid = false
  }

  if (!form.message.trim()) {
    errors.message = 'Escreva sua mensagem'
    valid = false
  }

  return valid
}

/* ------------------------
  SUBMIT
------------------------ */
async function handleSubmit() {
  if (isLoading.value) return
  if (!validate()) return

  isLoading.value = true

  const payload = { ...form }
  console.log('FORM DATA:', payload)

  // simula envio (API)
  await new Promise(resolve => setTimeout(resolve, 2000))

  // reset
  Object.assign(form, {
    name: '',
    email: '',
    company: '',
    message: '',
  })

  isLoading.value = false
}
</script>

<template>
  <div
    class="
      bg-white
      rounded-[25px]
      px-[15px] py-[20px]
      lg:p-[35px]
      w-full
    "
  >
    <form
      class="flex flex-col gap-[30px]"
      @submit.prevent="handleSubmit"
    >
      <!-- Nome -->
      <div class="flex flex-col gap-1">
        <input
          v-model="form.name"
          type="text"
          placeholder="Seu nome"
          class="
            w-full
            h-[48px]
            border
            border-[#A6A6A6]
            rounded-[16px]
            px-4
            text-[16px]
            outline-none
            placeholder:text-[#A6A6A6]
          "
        />
        <span v-if="errors.name" class="text-sm text-red-500">
          {{ errors.name }}
        </span>
      </div>

      <!-- Email -->
      <div class="flex flex-col gap-1">
        <input
          v-model="form.email"
          type="email"
          placeholder="Seu email"
          class="
            w-full
            h-[48px]
            border
            border-[#A6A6A6]
            rounded-[16px]
            px-4
            text-[16px]
            outline-none
            placeholder:text-[#A6A6A6]
          "
        />
        <span v-if="errors.email" class="text-sm text-red-500">
          {{ errors.email }}
        </span>
      </div>

      <!-- Empresa -->
      <div class="flex flex-col gap-1">
        <input
          v-model="form.company"
          type="text"
          placeholder="Empresa"
          class="
            w-full
            h-[48px]
            border
            border-[#A6A6A6]
            rounded-[16px]
            px-4
            text-[16px]
            outline-none
            placeholder:text-[#A6A6A6]
          "
        />
        <span v-if="errors.company" class="text-sm text-red-500">
          {{ errors.company }}
        </span>
      </div>

      <!-- Mensagem -->
      <div class="flex flex-col gap-1">
        <textarea
          v-model="form.message"
          placeholder="Mensagem"
          class="
            w-full
            h-[95px]
            border
            border-[#A6A6A6]
            rounded-[16px]
            px-4
            py-3
            text-[16px]
            outline-none
            resize-none
            placeholder:text-[#A6A6A6]
          "
        ></textarea>
        <span v-if="errors.message" class="text-sm text-red-500">
          {{ errors.message }}
        </span>
      </div>

      <!-- Botão -->
      <PrimaryButton
        type="submit"
        class="w-full h-[48px] rounded-[16px]"
        :disabled="isLoading"
      >
        <span
          v-if="isLoading"
          class="flex items-center justify-center gap-2"
        >
          <svg
            class="w-5 h-5 animate-spin text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          <span>Enviando…</span>
        </span>

        <span v-else>
          Enviar mensagem
        </span>
      </PrimaryButton>
    </form>
  </div>
</template>
