/*9. Desarrolla una función que genere y devuelva los primeros N términos de la serie de Fibonacci*/
function generarFibonacci(N) {
    const fibonacci = [];
    let a = 0, b = 1;
    let contador = 0;

    while (contador < N) {
        fibonacci.push(a);
        let siguiente = a + b;
        a = b;
        b = siguiente;
        contador++;
    }

    return fibonacci;
}
let N = 7; // Puedes cambiar este valor para probar con otros números
let resultado = generarFibonacci(N);
console.log(`Los primeros ${N} términos de la serie de Fibonacci son: ${resultado}`);

