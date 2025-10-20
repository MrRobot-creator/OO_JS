// Classe abstrata (simulada) - Carro
class Carro {
    constructor(marca, modelo, ano) {
        if (this.constructor === Carro) {
        }
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    informacoes() {
        return `${this.marca} ${this.modelo} (${this.ano})`;
    }
}

// Primeira classe herdeira - CarroEsportivo
class CarroEsportivo extends Carro {
    constructor(marca, modelo, ano, potencia) {
        super(marca, modelo, ano);
        this.potencia = potencia;
    }

    tipo() {
        return "Esportivo";
    }

    acelerar() {
        return `O ${this.modelo} está acelerando com ${this.potencia} cavalos de potência!`;
    }
}

// Segunda classe herdeira - CarroFamilia
class CarroFamilia extends Carro {
    constructor(marca, modelo, ano, assentos) {
        super(marca, modelo, ano);
        this.assentos = assentos;
    }

    tipo() {
        return "Família";
    }

    capacidade() {
        return `Este carro tem ${this.assentos} assentos para conforto da família`;
    }
}

// Criando três instâncias de objetos
const carro1 = new CarroEsportivo("Ferrari", "488 GTB", 2023, 670);
const carro2 = new CarroFamilia("Toyota", "Corolla", 2024, 5);
const carro3 = new CarroEsportivo("Porsche", "911 Turbo", 2024, 640);

// Testando os objetos
console.log(carro1.informacoes());
console.log(`Tipo: ${carro1.tipo()}`);
console.log(carro1.acelerar());

console.log("\n" + carro2.informacoes());
console.log(`Tipo: ${carro2.tipo()}`);
console.log(carro2.capacidade());

console.log("\n" + carro3.informacoes());
console.log(`Tipo: ${carro3.tipo()}`);
console.log(carro3.acelerar());