let nome=new String("Nikolas Mauer Godoy 2006")
let email="nikolas@nikolas.com.br"
let numeros="1, 10, 100, 1000"

console.log(nome)

console.log(nome.search(/godoy/i))

console.log(nome.match(/O/ig))

console.log(nome.replace(/o/ig,"Teste"))

console.log(nome.match(/[a-g|h-z|0-9]/ig))

//Metacaracteres
console.log(nome.match(/\d/ig)) //Números
console.log(nome.match(/\s/ig)) //Espaços
console.log(nome.match(/\bP/ig)) //

//Quantificadores
console.log(numeros)
console.log(nome.match(/o+|s+/ig))
console.log(numeros.match(/10/ig))
console.log(numeros.match(/10+/ig))
console.log(numeros.match(/10*/ig))
console.log(numeros.match(/10?/ig))
