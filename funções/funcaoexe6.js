function NumeroMaior(numeros) {

let maior = numeros[0];

    for (let i = 0; i <numeros.length; i++) {
        if (numeros[i] > maior) {
            maior = numeros[i]    
         }
    }
return maior;
}
console.log(NumeroMaior([1,2,3,4,5,6,7]))