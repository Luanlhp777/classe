const carro = {
    marca: "Toyota",
    modelo: "Corolla",
    ano: 2021,
    mostrarInfo: function(){
        return `Carro: ${this.marca} ${this.modelo}`
    }
}
console.log(carro.mostrarInfo());
