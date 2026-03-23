
// 1. FUNÇÃO VOID (Vazia)

function dizerOla() {
    console.log("Olá! Bem-vindo ao sistema.");
}
dizerOla(); 



// 2. FUNÇÃO COM PARÂMETROS

function somarValores(numero1, numero2) {
    let resultado = numero1 + numero2;
    console.log(`A soma deu: ${resultado}`);
}
somarValores(10, 5);  
somarValores(100, 200); 



// 3. FUNÇÃO COM RETURN

function calcularJuros(valorInicial, taxa) {
    let rendimento = valorInicial + (valorInicial * taxa);
    return rendimento; 
}
let meuInvestimento = calcularJuros(1000, 0.10); 
console.log(`Meu dinheiro rendeu e agora tenho R$ ${meuInvestimento}`);



// 4. ARROW FUNCTION (Função Flecha)

const calcularJurosModerno = (valorInicial, taxa) => {
    let rendimento = valorInicial + (valorInicial * taxa);
    return rendimento;
}
let investimentoModerno = calcularJurosModerno(5000, 0.10);
console.log(`Cálculo com Arrow Function: R$ ${investimentoModerno}`);

const multiplicar = (a, b) => a * b;
console.log(`Multiplicação rápida: ${multiplicar(5, 5)}`);