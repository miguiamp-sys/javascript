/*let opcion = 5;
switch (opcion) {
  case 1:
    console.log("Opción 1");
    break;
  case 2:
    console.log("Opción 2");
    break;
  case 3:
    console.log("Opción 3");
    break;
    default:
        console.log("Te has pasado de rango")
}
*/
/*let mes = Number(prompt("Indique que mes quieres: "));
switch (mes) {
  case 12:
  case 1:
  case 2:
    if(mes===12){
        console.log("Es Diciembre")
    }else if (mes===1){
        console.log("Es Enero")
    }else{
        console.log("Es Febrero")
    }
alert("Es invierno");
    break;
  case 3:
  case 4:
  case 5:
        if(mes===3){
        console.log("Es Marzo")
    }else if (mes===4){
        console.log("Es Abril")
    }else{
        console.log("Es Mayo")
    }
alert("Es primavera");
    break;
  case 6:
  case 7:
  case 8:
        if(mes===6){
        console.log("Es Junio")
    }else if (mes===7){
        console.log("Es Julio")
    }else{
        console.log("Es Agosto")
    }
alert("Es verano");
    break;
  case 9:
  case 10:
  case 11:
        if(mes===9){
        console.log("Es Septiembre")
    }else if (mes===10){
        console.log("Es Octubre")
    }else{
        console.log("Es Noviembre")
    }
alert("Es otoño");
    break;
}*/
/*let menu = Number(
  prompt(`Tenemos:
    1.Hamburguesa: 8.50€
    2.Pizza: 10.00€
    3.Ensalada: 6.50€
    4.Pasta: 9.00€
    ¿Que desea comer?`),
);
let nombre;
let precio;
let exito;

switch (menu) {
  case 1:
    nombre = "Hamburguesa";
    precio = 8.5;
    exito = true;
    break;
  case 2:
    nombre = "Pizza";
    precio = 10.0;
    exito = true;
    break;
  case 3:
    nombre = "Ensalada";
    precio = 6.5;
    exito = true;
    break;
  case 4:
    nombre = "Pasta";
    precio = 9.0;
    exito = true;
    break;
  default:
    alert("No has declarado una opcion correcta");
}
if (exito) {
  let cantidad = Number(prompt("¿Cuantas unidades quiere?"));
  let bebida = confirm("¿Quiere bebida?");
  let preciototal;
  let preciobebida = 0;
  let preciomenu = precio * cantidad;
  if (bebida) {
    preciobebida = cantidad * 2;
    preciototal = preciomenu + preciobebida;
  }
  alert(`
    ===============RESTAURANTE===============
    Plato: ${nombre}
    Cantidad: ${cantidad}
    Precio por plato: ${precio}
    Subtotal: ${preciomenu}
    Bebida: ${preciobebida}
    ------------------------------------------
    Precio Total: ${preciototal}
    `);
}
*/
let nombre = prompt("¿Cual es tu nombre?: ");
let personaje = prompt(`Que personaje escoges:
Guerrero
Mago
Arquero`);
let vidajug = 0;
let fuerzajug = 0;
let vidaenem = 100;
let fuerzaenem = Math.floor(Math.random() * (40 - 20 + 1) + 20);
switch (personaje.toLowerCase()) {
  case "Guerrero":
    vidajug = 100;
    fuerzajug = 30;
    break;
  case "Mago":
    vidajug = 80;
    fuerzajug = 40;
    break;
  case "Arquero":
    vidajug = 90;
    fuerzajug = 35;
    break;
  default:
    console.log("No ha introducido una clase correcta.");
}
console.log("Primera ronda");
vidaenem -= fuerzajug;
console.log("La vida del enemigo quedó en: " + vidaenem);
vidajug -= fuerzaenem;
console.log("La vida del jugador quedó en: " + vidajug);

if (vidaenem === vidajug) {
  console.log("Ha habido un empate");
} else if (vidaenem > vidajug) {
  console.log("Ha ganado el enemigo");
} else {
  console.log(nombre + "has ganado");
}
console.log(`
    ============ESTADISTICAS===============
    Jugador: ${nombre}
    Vida: ${personaje}
    Fuerza: ${fuerzajug}
    ---------------ENEMIGO-----------------
    Vida: ${vidaenem}
    Fuerza: ${fuerzaenem}`);
