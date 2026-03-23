
// Criando um objeto representando uma namorada
let namorada = {
    nome: "Ana Clara",
    idade: 17,
    cidade: "São Paulo"
};
console.log(namorada)
// Acessando propriedades do objeto
console.log(namorada.nome);  // Saída: Ana Clara
console.log(namorada.idade); // Saída: 17

let namorados = [
    {
        nome: "Ana Clara",
        idade: 17,
        cidade: "São Paulo"
    },
    {
        nome: "Nikolas",
        idade: 19,
        cidade: "São Paulo"
    }
];


for (let namorado of namorados) {
    console.log("Nomes:", namorado.nome);
    
}
 console.log("Nikolas e Ana Clara são um Casal")
/*
console.log(namorados[0]) 
console.log(namorados[1])
*/

// console.log(namorados)

/*
console.log(namorados[0].nome) 
console.log(namorados[0].idade)
console.log(namorados[0].cidade)

console.log(namorados[1].nome)
console.log(namorados[1].idade)
console.log(namorados[1].cidade)
*/

// Criando um array de frutas
let fru = ["maçã", "banana", "uva"];

// Acessando elementos do array
console.log(fru[0]);  // Saída: maçã
console.log(fru[1]);  // Saída: banana
console.log(fru[2]);  // Saída: uva

/*
let frutas = ["maçã", "banana", "uva"];

// Usando forEach para imprimir cada fruta
frutas.forEach(function(fruta) {
    console.log(fruta);
});

// Saída: maçã, banana e uva
*/

// Usando map para criar um novo array com o dobro de cada número
let num = [1, 2, 3];
let dobrados = num.map(function(numero) {
    return numero * 2;
});
console.log(dobrados); // Saída: [2, 4, 6]

// Usando filter para obter apenas números pares
let numeros = [1, 2, 3, 4, 5, 6];
let pares = numeros.filter(function(numero) {
    return numero % 2 === 0;
});
console.log(pares);  // Saída: [2, 4, 6]

let carro = {
    modelo: "Civic",
    ano: 2020
};

for(let chave in carro){
    console.log(chave + ":" + carro[chave]);
}

/*
let car = {
    modelo: "Civic",
    ano: 2020
};


Object.keys(car).forEach(function(chave) {
    console.log(chave + ": " + car[chave]);
});
*/

// Saída:
// modelo: Civic
// ano: 2022

// Adicionando uma nova propriedade
carro.cor = "preto";

console.log(carro);
// Saída: { modelo: 'Civic', ano: 2020, cor: 'preto' }

// Atualizando o ano do carro
carro.ano = 2020;

console.log(carro);
// Saída: { modelo: 'Civic', ano: 2020, cor: 'preto' }

// Removendo a propriedade 'cor'
delete carro.cor;

console.log(carro);
// Saída: { modelo: 'Civic', ano: 2020 }