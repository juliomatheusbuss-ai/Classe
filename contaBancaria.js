class Conta{
    constructor(cpf, nome, saldo){
        this.cpf = cpf,
        this.nome = nome,
        this.saldo = saldo
    }

depositar (dinheiro){
        this.saldo += dinheiro;
        console.log("Valor de Deposito: R$", dinheiro+ ". Saldo Atual: R$", this.saldo);
}

sacar (dinheiro){
        this.saldo -= dinheiro;
        console.log("Valor de Saque: R$", dinheiro+ ". Saldo Atual", this.saldo);
}

transferencia(dinheiro, contaRecebedora){    
    this.sacar(dinheiro),
    contaRecebedora.depositar(dinheiro);
    console.log("Valor de Transferencia: R$", dinheiro + ". Saldo Atual REMETENTE: R$", this.saldo, ". Saldo Atual DESTINATÁRIO: R$", contaRecebedora.saldo);
}
}

let PedroTrembolona = new Conta("000.111.222-3", "Pepeuzada", 1999000)
let JulioBiu = new Conta("999.888.777-6","Julio Da Banana" , 20)

PedroTrembolona.depositar(500)
PedroTrembolona.sacar(600)
PedroTrembolona.transferencia(700, JulioBiu)