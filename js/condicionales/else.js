/*let capacidad = 80;
let personas = Number(prompt("Indique las personas que hay: "));
let personasrest=capacidad - personas;
if (capacidad > personas) {
  console.log("Quedan: " + personasrest  + " plazas");
} else {
  personasrest = "Aforo completo";
}
*/
/*const PASSWRD ="zarano"
let nombre= prompt("Indique su nombre de usuario: ")
let password = prompt("Indique una contraseña: ")
if (password===PASSWRD) {
  alert("Bienvenid@: "+nombre);
} else {
  (password!==PASSWRD)
  alert("Acceso denegado");
}*/

let jugador=prompt("Introduce el nombre de jugador")
let tiradajug=Math.floor(Math.random()*6)+1
let tiradaord=Math.floor(Math.random()*6)+1
if (tiradajug>tiradaord)
    alert("Has ganado")
else {
    alert("Has perdido")
}
console.log(`Tu puntuacióyn ha sido de ${tiradajug} y la del ordenador ha sido de ${tiradaord}`)