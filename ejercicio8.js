/*8. Escribe una función que calcule la potencia de un número (base^exponente) utilizando un ciclo for, 
sin usar el operador de potencia **.*/
function calcularPotencia(base, exponente) {
    let resultado = 1;
    let i = 0;

    while (i < exponente) {
        resultado *= base; // Multiplica la base por sí misma
        i++;
    }

    return resultado;
}
let base = 8; // Puedes cambiar este valor para probar con otras bases
let exponente = 2; // Puedes cambiar este valor para probar con otros exponentes
let resultado = calcularPotencia(base, exponente);
console.log(`${base} elevado a la ${exponente} es = ${resultado}`);  

