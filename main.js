// Classe pai (abstração)
class Animal {
    constructor(nome, idade) {
        if (new.target === Animal) {
            throw new Error("Não é possível instanciar uma classe abstrata");
        }
        this.nome = nome;
        this.idade = idade;
    }

    emitirSom() {
        throw new Error("Método 'emitirSom()' deve ser implementado");
    }

    mover() {
        throw new Error("Método 'mover()' deve ser implementado");
    }

    dormir() {
        return `${this.nome} está dormindo`;
    }

    info() {
        return `${this.nome} - ${this.idade} anos`;
    }
}

// Primeira classe herdeira
class Cachorro extends Animal {
    constructor(nome, idade, raca) {
        super(nome, idade);
        this.raca = raca;
    }

    emitirSom() {
        return "Au au!";
    }

    mover() {
        return `${this.nome} está correndo`;
    }

    buscarOsso() {
        return `${this.nome} está buscando um osso`;
    }
}

// Segunda classe herdeira
class Gato extends Animal {
    constructor(nome, idade, cor) {
        super(nome, idade);
        this.cor = cor;
    }

    emitirSom() {
        return "Miau!";
    }

    mover() {
        return `${this.nome} está pulando silenciosamente`;
    }

    arranharMoveis() {
        return `${this.nome} está arranhando os móveis`;
    }
}

// Criando três instâncias de objetos
const rex = new Cachorro("Rex", 3, "Labrador");
const felix = new Gato("Felix", 2, "preto");
const toto = new Cachorro("Totó", 5, "Vira-lata");

// Testando os objetos
console.log("=== INSTÂNCIAS CRIADAS ===");

console.log("\n--- Rex (Cachorro) ---");
console.log(rex.info());
console.log(rex.emitirSom());
console.log(rex.mover());
console.log(rex.buscarOsso());

console.log("\n--- Felix (Gato) ---");
console.log(felix.info());
console.log(felix.emitirSom());
console.log(felix.mover());
console.log(felix.arranharMoveis());

console.log("\n--- Totó (Cachorro) ---");
console.log(toto.info());
console.log(toto.emitirSom());
console.log(toto.dormir());

// Tentativa de instanciar a classe abstrata (vai gerar erro)
try {
    const animal = new Animal("Genérico", 1);
} catch (error) {
    console.log("\n--- Tentativa de instanciar classe abstrata ---");
    console.log("Erro:", error.message);
}