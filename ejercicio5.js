//5. Algoritmo para calcular el factorial de un número while//
function calcularFactorial(numero) {
    let factorial = 1;
    let i = 1;

    while (i <= numero) {
        factorial *= i;
        i++;
    }

    return factorial;
}
let numero = 6; // Puedes cambiar este valor para calcular el factorial de otro número
let resultado = calcularFactorial(numero);
console.log(`El factorial de ${numero} es: ${resultado}`);
