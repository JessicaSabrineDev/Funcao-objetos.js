//Criando um array com objetos
let alunos = [
    {nome: "Jessica", idade: 26, cidade: "Uberaba"},
    {nome: "Maria Alice", idade: 20, cidade: "Uberlândia"},
    {nome: "Lucas", idade: 30, cidade: "Curitiba" },
    {nome: "Jose", idade: 21, cidade:"Uberaba"},
    {nome: "Michael", idade: 31, cidade:"Conceição das Alagoas"},
    {nome: "Helena", idade: 22, cidade: "Araxá"}
];
console.log("Aluno: " + alunos[0].nome);

// Adicionar um novo aluno 

alunos.push({nome:"Joana", idade: 51, cidade: "São Paulo"})
console.log(alunos);

// Alterar um dado usando indice

alunos[1].cidade = "Ubatuba"
console.log(alunos);

// Alterar um dado usando nome

for (let i = 0; i < alunos.length; i++) {
    if (alunos[i].nome === "Joana") {
        alunos[i].cidade = "Salvador"
    }
}
console.log(alunos);

// Deletando um objeto usando splice

for (let i = 0; i < alunos.length; i++) {
    if (alunos[i].nome === "Joana") {
       alunos.splice (i,1);
    }
}
console.log(alunos);

// Deletando um objeto usando filter

alunos = alunos.filter(aluno => aluno.nome !== "Joana");

console.log(alunos);