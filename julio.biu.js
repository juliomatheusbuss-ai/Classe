class Cliente {
    constructor(nome, email, tel, cpf){
        this.nome = nome;
        this.email = email;
        this.tel = tel;
        this.cpf = cpf;
    }

    getNome(){
        return this.nome
    }
    setNome(novoNome){
        this.nome = novoNome 
    }
    getEmail(){
        return this.email
    }
    setEmail(novoEmail){
        this.email = novoEmail
    }
    getTel(){
        return this.tel
    }
    setTel(novoTel){
        this.tel = novoTel
    }
    getCPF(){
        return this.cpf
    }
    setCPF(novoCpf){
        this.cpf = novoCpf
    }
}


class GerenciadorCliente {
    constructor(){
        this.lista = []
    }

    cadastrarCliente(nome,email,tel,cpf){
        let novoCliente = new Cliente(nome, email, tel, cpf);
        this.lista.push(novoCliente);
    }

    buscarCliente(cpf){
        for (let cliente of this.lista){
            if (cliente.getCPF() === cpf){
                return cliente
            }
        }
        console.log("Cliente não encontrado")
    }

    deletarCliente(cpf){
        let indice = this.lista.indexOf(this.buscarCliente(cpf));
        this.lista.splice(indice,1);
        console.log(this.lista);
    }
}

let gerencia = new GerenciadorCliente();

gerencia.cadastrarCliente("joel","111@gmail.com", "9999999999", "123.456.789-00");
gerencia.cadastrarCliente("julio", "juliobiuDoBugio@gmail.com", "11111111111", "100.200.300-11");
gerencia.cadastrarCliente("Fabio", "chicotripa466@gmail.com", "888888888", "133.244.355-66");
gerencia.cadastrarCliente("Chico", "chicãoTurbo@gmail.com", "909099909", "012.034.025-80");

console.log(gerencia.lista)
gerencia.deletarCliente("123.456.789-00")

const fs = require("fs");

const dados = JSON.stringify(gerencia.lista, null, 2);
fs.appendFileSync("dados.json", dados);
console.log("Arquivo criado!");
