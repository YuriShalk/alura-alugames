function alterarStatus(jogoId) {
  let jogo = document.getElementById(`game-${jogoId}`);
  let imagemDoJogo = jogo.querySelector(".dashboard__item__img");
  let botao = jogo.querySelector(".dashboard__item__button");
  let estaAlugado = imagemDoJogo.classList.contains("dashboard__item__img--rented");
  
  if (estaAlugado) {
    if(!confirmarDevolucao()) return;

    imagemDoJogo.classList.remove("dashboard__item__img--rented");
    botao.textContent = "Alugar";
    botao.classList.remove("dashboard__item__button--return");
  } else {
    imagemDoJogo.classList.add("dashboard__item__img--rented");
    botao.textContent = "Devolver";
    botao.classList.add("dashboard__item__button--return");
  }

  mostrarQuantidadeDeJogosAlugados();
}

// Atividades a mais não obrigatórias
function confirmarDevolucao() {
  return confirm("Tem certeza que deseja devolver este jogo?");
}

function mostrarQuantidadeDeJogosAlugados() {
  console.log("Quantidade de jogos alugados: " + document.querySelectorAll(".dashboard__item__img--rented").length);
}

function ordenarNumeros() {
  let num1 = parseFloat(document.getElementById("number-1").value);
  let num2 = parseFloat(document.getElementById("number-2").value);
  let num3 = parseFloat(document.getElementById("number-3").value);

  let numeros = [num1, num2, num3];
  numeros.sort((a, b) => a - b);
  alert("Números ordenados: " + numeros.join(", "));
}

function checarPalindromo() {
  let palavra = document.getElementById("palavra").value;
  let palavraLimpa = palavra.replace(/\s/g, '').toLowerCase();
  let palavraReversa = palavraLimpa.split('').reverse().join('');
  
  if (palavraLimpa === palavraReversa) {
    alert(`A palavra "${palavra}" é um palíndromo!`);
  } else {
    alert(`A palavra "${palavra}" NÃO é um palíndromo.`);
  }
}