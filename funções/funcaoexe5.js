function SomarArray(numeros) {
let soma = 0;

    for ( let i = 0; i < numeros.length; i++) {

       soma += numeros[i];
    }

return soma;

}
console.log(SomarArray([1,1,1,1,1]))