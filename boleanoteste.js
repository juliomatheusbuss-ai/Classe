let a = 5;
let b = 10;
let c = a;

a = 10;
b = 5;
c = a;

let maioridade = 18;
let idade = 17;


function ehMaiorDeIdade(idade) {
return idade >= maioridade

}
console.log(ehMaiorDeIdade(20))
console.log(ehMaiorDeIdade(15))


let min = 10;
let max = 50;
let numero = 32;

function estaNoIntervalo(numero) {
    resultado = numero >= min && numero <= max;

    return resultado
}

console.log(estaNoIntervalo(26))
console.log(estaNoIntervalo(50))