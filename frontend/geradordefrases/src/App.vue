<script setup>
import { ref } from "vue"

const quote = ref("Clique no botão para gerar uma frase")

async function getQuote() {
  const response = await fetch("http://localhost:3000/quote")

  const data = await response.json()

  quote.value = data.quote
}
</script>

<template>
  <div style="text-align:center; margin-top:100px">

    <h1>Gerador de Frases Motivacionais</h1>

    <p style="font-size:20px; margin:20px">
      {{ quote }}
    </p>

    <button @click="getQuote">
      Gerar frase
    </button>

  </div>
</template>