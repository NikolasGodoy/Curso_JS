/*
exports.add = function add(a, b) {
    return a + b;
}

exports.greeting =`Hello`

exports.sub = function (a, b) {
    return a - b;
}

module.exports = sub;


class Greeter {
    greet(name){

    }
}

const greeterInstance = new Greeter();
module.exports = greeterInstance;
*/



class Greeter {
    greet(name) {
        return 'Hello ' + name;
    }
}

const greeterInstance = new Greeter();
console.log(`Arquivo module rodando...`)
module.exports = greeterInstance;