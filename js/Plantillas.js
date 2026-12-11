/*let nombre = prompt("Nombre del destinatario: ");
let tipo = prompt("Indique el tipo de la flor: ");
let precio = Number(prompt("¿Que precio tiene cada flor?"));
let numero = Number(prompt("¿Cuantas flores quiere?"));
const ENVOLTORIO = 2.5;
let preciofinal=(numero+precio+ENVOLTORIO)
console.log(`
    ==============
    PEDIDO FLORES
    ==============
    Para: ${nombre.toUpperCase()}
    Tipo de flor: ${tipo.charAt(0).toUpperCase()+tipo.substring (1).toLowerCase()}
    Número de flores: ${numero}
    Precio por flor: ${precio}€
    Envoltorio: ${ENVOLTORIO}€
    ==============
    Total pedido: ${(numero*precio+ENVOLTORIO).toFixed(2)}€`)
*/

let nombre = prompt("Nombre del lector/a: ")
let titulo = prompt("Título del libro: ")
let autor = prompt("Nombre del autor: ")
let paginas = Number(prompt("Número de páginas: "))
let nom=nombre.toUpperCase().substring(0,3);
let tit=titulo.toUpperCase().substring(0,3);
let c1=Math.floor(Math.random()*10);
let c2=Math.floor(Math.random()*10);
let c3=Math.floor(Math.random()*10);
const DURACION = 7
let pagdia = Math.ceil(paginas/DURACION)
console.log(`
    =====PRESTAMO=====
Lector/a: ${nombre}
Título: ${titulo}
Autor: ${autor}
Número de páginas: ${paginas}
Código de préstamo: ${nom}-${tit}-${c1}${c2}${c3}

Duración: ${DURACION}
Páginas diarias: ${pagdia}
    `)