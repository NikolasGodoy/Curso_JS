/*
const math = require('./module.js');

console.log(math.greeting);
console.log("main");

console.log(math.add(1, 2));
*/
const greeter = require('./module.js');
console.log('Arquivo main rodando...');
console.log(greeter.greet('Dana'));