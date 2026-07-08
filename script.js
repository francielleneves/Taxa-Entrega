/* =========================================================
   script.js — Lógica do cálculo
   ========================================================= */

// Captura os elementos da tela
const inputDistancia   = document.getElementById("distancia");
const inputChuva       = document.getElementById("chuva");
const botaoCalcular    = document.getElementById("botaoCalcular");
const emojiTempo       = document.getElementById("emojiTempo");
const taxaBaseEl       = document.getElementById("taxaBase");
const adicionalChuvaEl = document.getElementById("adicionalChuva");
const precoFinalEl     = document.getElementById("precoFinal");

// Formata um número como moeda: 5 -> "R$ 5,00"
function formatarReal(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

// ETAPA 2 — PROCESSAMENTO
function calcular() {
  const distancia = Number(inputDistancia.value);
  const chovendo  = inputChuva.checked;

  // Validação simples: distância precisa ser um número válido e não negativo
  if (isNaN(distancia) || distancia < 0 || inputDistancia.value === "") {
    alert("Por favor, digite uma distância válida (número maior ou igual a 0).");
    return;
  }

  // Define a taxa base conforme a distância
  let taxaBase;
  if (distancia <= 5) {
    taxaBase = 5.0;
  } else if (distancia <= 10) {
    taxaBase = 8.0;
  } else {
    taxaBase = 10.0;
  }

  // Adicional de chuva
  const adicional = chovendo ? 2.0 : 0.0;

  // Valor final
  const total = taxaBase + adicional;

  // ETAPA 3 — SAÍDA: atualiza a tela
  taxaBaseEl.textContent       = formatarReal(taxaBase);
  adicionalChuvaEl.textContent = formatarReal(adicional);
  precoFinalEl.textContent     = formatarReal(total);
}

// Detalhe visual: muda o tema e o emoji conforme a chuva (na hora que liga/desliga)
function atualizarTema() {
  const chovendo = inputChuva.checked;
  document.body.classList.toggle("chovendo", chovendo);
  emojiTempo.textContent = chovendo ? "🌧️" : "☀️";
}

// Calcula quando o botão é clicado
botaoCalcular.addEventListener("click", calcular);

// Permite calcular apertando "Enter" no campo de distância
inputDistancia.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") calcular();
});

// Atualiza o tema visual assim que a chuva é ligada/desligada
inputChuva.addEventListener("change", atualizarTema);