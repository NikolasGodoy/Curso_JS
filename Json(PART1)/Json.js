const time={
    nome:"São Paulo FC",
    fundação:"1930",
    estadio:"Morumbis",
    titulos:{
        conquista01:"Libertadores", 
        conquista02:"Mundial",
        conquista03:"Copa do Brasil",
        conquista04:"Brasileirão",
        conquista05:"Paulistão",
        conquista06:"Supercopa do Brasil",
        conquista07:"Recopa"
    }
}


const string_time='{"nome":"São Paulo FC","fundação":"1930","estadio":"Morumbis","titulos":{"conquista01":"Libertadores","conquista02":"Mundial","conquista03":"Copa do Brasil","conquista04":"Brasileirão","conquista05":"Paulistão","conquista06":"Supercopa do Brasil","conquista07":"Recopa"}}'

const s_json_time=JSON.stringify(time) //Converte objeto em string JSON
const o_json_time=JSON.parse(string_time) //Converte String JSON em objeto

console.log(time)
console.log(s_json_time)
console.log(o_json_time)