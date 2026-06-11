class Livro {
    constructor(titulo, autor, ano){
        this.titulo = titulo;
        this.autor = autor;
        this.ano = ano;
    }
    exibirDetalhes(){
        return `📚 ${this.titulo} por ${this.autor} ${this.ano}`
    }

}
const livro1 = new Livro("Titulo01", "Autor01", 2000);
console.log(livro1.exibirDetalhes())

module.exports = Livro;