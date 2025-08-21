// 1. Função que soma dois valores
function somarDoisValores(a, b) {
  return a + b;
}

function executarSomaSimples() {
  const resultado = somarDoisValores(8, 4); // exemplo
  const resultadoCom5 = resultado + 5;
  exibir(`Resultado da soma + 5: ${resultadoCom5}`); // 8 + 4 + 5 = 17
}

// 2. Variável sem valor e função que altera essa variável
let minhaVariavel;

function atualizarVariavel(novoValor) {
  minhaVariavel = novoValor;
  return `O valor da variável agora é ${minhaVariavel}.`;
}

function executarAtualizacao() {
  const input = document.getElementById("novoValor").value;
  const valor = Number(input);
  const resultado = atualizarVariavel(valor);
  exibir(resultado);
}

// 3. Função que valida 3 argumentos e faz multiplicação + 2
function multiplicarComValidacao(a, b, c) {
  if (a == null || b == null || c == null) {
    return "Preencha todos os valores corretamente!";
  }
  return a * b * c + 2;
}

function executarMultiplicacao() {
  const a = Number(document.getElementById("multiA").value);
  const b = Number(document.getElementById("multiB").value);
  const c = Number(document.getElementById("multiC").value);

  const resultado = multiplicarComValidacao(a, b, c);
  exibir(`Resultado da multiplicação: ${resultado}`);
}

// 4. Função com múltiplos comportamentos baseada na quantidade de argumentos
function comportamentoFlexivel(a, b, c) {
  if (a != null && b == null && c == null) return a;
  if (a != null && b != null && c == null) return a + b;
  if (a != null && b != null && c != null) return (a + b) / c;
  if (a == null && b == null && c == null) return false;
  return null;
}

function testarComportamentos() {
  const resultados = [
    comportamentoFlexivel(),             // false
    comportamentoFlexivel(10),          // 10
    comportamentoFlexivel(5, 3),        // 8
    comportamentoFlexivel(6, 6, 3),     // 12 / 3 = 4
    comportamentoFlexivel(undefined, 2) // null
  ];

  exibir(`Resultados:\n1. ${resultados[0]}\n2. ${resultados[1]}\n3. ${resultados[2]}\n4. ${resultados[3]}\n5. ${resultados[4]}`);
}

// Utilitário
function exibir(msg) {
  document.getElementById("saida").textContent = msg;
}
