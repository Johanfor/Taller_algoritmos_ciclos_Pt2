//4. Algoritmo para contar ocurrencias de 'a' en un texto//
function contarOcurrencias(texto, letra) {
    let contador = 0;
    let i = 0;

    while (i < texto.length) {
        if (texto[i].toLowerCase() === letra.toLowerCase()) {
            contador++;
        }
        i++;
    }

    return contador;
}

let texto = "Análisis de algoritmos y programación orientada a objetos";
let letra = 's';// Aca puedes cambiar la letra que deseas contar
let resultado = contarOcurrencias(texto, letra);
console.log(`La letra '${letra}' aparece ${resultado} veces en el texto.`);