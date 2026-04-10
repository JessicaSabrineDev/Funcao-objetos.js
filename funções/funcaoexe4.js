function PositivoNegativo(numero) {
    if ( numero > 0) {
        return "Positivo";
    }else if ( numero < 0) {
        return "Negativo";
    }else {
        return "ZERO";
    }
}
console.log(PositivoNegativo(5))