class Usuario {

    constructor(nome, idade, tipo){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    exibirInfo(){
        return `Usuário: ${this.nome} Idade: ${this.idade} `
    }
    exibirLivro(){
        return `${this.nome} pegou um livro emprestado`
    }
}
// const usuario1 = new Usuario("João", 33, "Aluno");
// console.log(usuario1.exibirInfo())

module.exports = Usuario;

