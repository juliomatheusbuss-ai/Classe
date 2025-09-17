let peso1 = 88
let peso2 = 76
let peso3  = 92

let altura1 = 1.88
let altura2 = 1.75
let altura3 = 1.80

function IMC(peso, altura){
    return peso/altura**2
}
console.log("PRIMEIRO IMC CALCULO: ", IMC(peso1, altura1))
console.log("SEGUNDO IMC CALCULO: ", IMC(peso2, altura2))
console.log("TERCEIRO IMC CALCULO: ", IMC(peso3, altura3))

let IMC1 = 24.89
let IMC2 = 24.81
let IMC3 = 28.39

function media(IMC1,IMC2,IMC3){
    return (IMC1, IMC2, IMC3)/3;
    }
    console.log("A MEDIA FOI: ", media(IMC1, IMC2, IMC3))
    