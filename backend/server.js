const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())

const quotes = [
  "Disciplina vence motivação.",
  "Feito é melhor que perfeito.",
  "Pequenos passos todos os dias.",
  "Consistência cria resultados.",
  "O progresso é melhor que a perfeição."
]

app.get("/quote", (req, res) => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]

  res.json({
    quote: randomQuote
  })
})

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000")
})