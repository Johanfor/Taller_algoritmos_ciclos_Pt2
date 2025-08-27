/*7. Implementa una función que calcule la suma de los cuadrados 
de los primeros N números naturales.*/
function sumaCuadrados(N) {
    let suma = 0;
    let i = 1;

    while (i <= N) {
        suma += i * i; // Eleva al cuadrado y suma
        i++;
    }

    return suma;
}
let N = 12; // Puedes cambiar este valor para probar con otros números
let resultado = sumaCuadrados(N);
console.log(`La suma de los cuadrados de los primeros ${N} números naturales es: ${resultado}`);