const input1 = document.getElementById('num1');
const input2 = document.getElementById('num2');
const botao = document.getElementById('btn-somar');
const spanResultado = document.getElementById('soma');

function somarNumeros() {
  const valor1 = parseFloat(input1.value);
  const valor2 = parseFloat(input2.value);

  if (isNaN(valor1) || isNaN(valor2)) {
    spanResultado.textContent = 'Por favor, insira dois números válidos!';
    return;
  }

  const soma = valor1 + valor2;
  spanResultado.textContent = soma;
}

botao.addEventListener('click', somarNumeros);