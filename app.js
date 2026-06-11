// Imports
const Usuario = require('./usuario')
const Livro = require('./livro')
const Biblioteca = require('./biblioteca')

// Usuario
const usuario1 = new Usuario("Luan", 34, "Aluno")


// Livros
const livro1 = new Livro("Titulo do livro", "Autor", 200)


// Biblioteca
const biblioteca = new Biblioteca("Biblioteca Central")


// Adicionar livros
biblioteca.adicionarLivro(livro1)

// Informação do usuario
console.log(usuario1.exibirInfo())

biblioteca.listarLivros();