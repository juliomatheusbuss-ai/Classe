class Aluno {
    constructor(Nome, Idade, CorCabelo) {
        this.Nome = Nome
        this.CorCabelo = CorCabelo
        this.idade = Idade 
    }
    Juventude (MaiorOuMenor) {
        this.idade += MaiorOuMenor
        console.log(this.Nome,"tem:", MaiorOuMenor)
    }
    Raça (PretoOuBranco) {
        this.CorCabelo += PretoOuBranco
        console.log("Ele é:", PretoOuBranco)
    }
}

let MarioMotopeças = new Aluno("Mario Mecanicas",0,"preto")
let GivaldoServiços = new Aluno("Givaldo Pinto",0, "branquelo")

MarioMotopeças.Juventude(35)
MarioMotopeças.Raça("preto")

GivaldoServiços.Juventude(47)
GivaldoServiços.Raça("Angolano")
