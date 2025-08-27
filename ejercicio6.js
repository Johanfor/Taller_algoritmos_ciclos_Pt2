/*6. Escribe una función que reciba un array de números y devuelva un nuevo array
 que contenga solo los números pares while*/
function filtrarNumerosPares(numeros) { 
   const numerosPares = [];
   let i = 0;
    while (i < numeros.length) {
        if (numeros[i] % 2 === 0) {
            numerosPares.push(numeros[i]);
        }
        i++;
    }
    return numerosPares;
}   
let arrayNumeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // Puedes cambiar este array para probar con otros números
let resultado = filtrarNumerosPares(arrayNumeros);
console.log("Estos son los numeros pares: " + resultado);
