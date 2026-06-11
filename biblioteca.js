class Biblioteca {
    constructor(nome){
        this.nome = nome;
        this.livros = [];
    }
    adicionarLivro(livro){
        this.livros.push(livro);
        console.log("Livro adicionado.")
    }
    listarLivros(){
        console.log(this.livros)
    }

}
// const biblioteca1 = new Biblioteca("Biblioteca Central")
// biblioteca1.adicionarLivro("Livro01")
// biblioteca1.adicionarLivro("Livro02")
// biblioteca1.listarLivros()

module.exports = Biblioteca;