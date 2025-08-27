//3. Algoritmo para generar la tabla de un numero dado por argumento en una función//
function generarTabla(numero) {
  console.log(`Tabla de multiplicar del ${numero}:`);
  let contador = 1; 
  while (contador <= 10) {
    let resultado = numero * contador; 
    console.log(`${numero} x ${contador} = ${resultado}`); 
    contador++; 
  }
}
generarTabla(7);