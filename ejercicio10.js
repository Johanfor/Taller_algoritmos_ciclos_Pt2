//10. Desarrolla una función que genere el total de las tablas de multiplicar dado un numero entero//
function generarTablasMultiplicar(numero) {
   let i = 1;
   console.log(`Tablas de multiplicar del ${numero}:`);
    while (i <= 10) {
        let resultado = numero * i;
        console.log(`${numero} x ${i} = ${resultado}`);
        i++;
    }
}
generarTablasMultiplicar(1); // Puedes cambiar el número//
