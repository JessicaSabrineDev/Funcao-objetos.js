function NumeroMenor(numeros) {

let menor = numeros[0];

    for (let i = 0; i <numeros.length; i++) {
        if (numeros[i] < menor) {
            menor = numeros[i]    
         }
    }
return menor;
}
console.log(NumeroMenor([7,6,5,4,3,2,1]))