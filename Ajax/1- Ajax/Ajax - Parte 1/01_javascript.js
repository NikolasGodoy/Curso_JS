function exemploVar() {
    if (true) {
        var x = 10;
        console.log("Dentro do if (var):", x); // 10
    }
    console.log("Fora do if (var):", x); // 10
}

function exemploLet() {
    if (true) {
        let y = 20;
        console.log("Dentro do if (let):", y); // 20
    }
    // console.log(y); // Erro! y não está definido fora do if
}

function exemploConst() {
    const z = 30;
    // z = 40; // Erro! Não é possível reatribuir uma constante
    console.log("Valor da const:", z); // 30
}

// ==========================================
// TESTES DE VARIÁVEIS E TIPOS
// ==========================================

console.log("Teste de hoisting do var:", x); // undefined (o var x = 5 é lido depois)
var x = 5;
console.log("Valor do var x:", x); // 5

// Primeira declaração das variáveis
var nome = "João";
let idade = 25;
const isAdulto = true;

// Tipos de dados
let salario = 2500.50; // number
let cidade = "Rio de Janeiro"; // string
let temperatura = 25;

// ==========================================
// ESTRUTURAS DE CONDIÇÃO (IF / ELSE)
// ==========================================

console.log("\n--- Teste de Temperatura ---");
if (temperatura > 30) {
    console.log("Está muito quente!");
} else if (temperatura > 20) {
    console.log("O clima está agradável.");
} else {
    console.log("Está um pouco frio.");
}

let numero = 10;

console.log("\n--- Teste de Número ---");
if (numero > 0) {
    console.log("O número é positivo.");
} else if (numero < 0) {
    console.log("O número é negativo.");
} else {
    console.log("O número é zero.");
}

// ==========================================
// ESTRUTURAS DE REPETIÇÃO (LOOPS E ARRAYS)
// ==========================================

console.log("\n--- Loop For Clássico ---");
for (let i = 0; i < 5; i++) {
    console.log("Número do For: " + i);
}

console.log("\n--- Loop For...Of (Array) ---");
const lista = [1, 2, 3, 4, 5, 6, 7]; // Boa prática: usar const para o array
for (var num of lista) {
    console.log("Número da Lista: " + num);
}

console.log("\n--- Loop While ---");
let contador = 0;
while (contador < 3) {
    console.log("Contagem While: " + contador);
    contador++;
}

// ==========================================
// FUNÇÕES E ESCOPO
// ==========================================

function saudacao(nomePessoa) {
    return "Olá, " + nomePessoa + "! Tudo bem?";
}

// Reatribuindo a variável que já existia lá em cima (sem usar let novamente)
nome = "Ana Clara";

console.log("\n--- Teste de Função ---");
// Passando a variável sem as aspas
let mensagem = saudacao(nome);
console.log(mensagem);

// Escopo
function exemploEscopo() {
    let local = "Variável local";
    console.log("Dentro da função de escopo:", local); // Visível apenas dentro da função
}

// ==========================================
// EXECUTANDO AS FUNÇÕES DO INÍCIO
// ==========================================
console.log("\n--- Executando as funções de teste de variáveis ---");
exemploVar();
exemploLet();
exemploConst();
exemploEscopo();