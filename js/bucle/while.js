/*let numero=1
while (numero <= 5){
    console.log(numero)
    numero++;
}*/
/*let contador=1
while (numero <= 5){
    console.log(`Repetición número ${contador}`)
    numero++;
}*/
/*let nota = Number(prompt("Introduce una nota entre 0 y 10"))
while (isNaN(nota)||nota<0||nota>10){
    alert("La nota introducida no es válida");
nota = Number(prompt("Introduce nuevamente la nota"))
}
alert(`La nota introducida es: ${nota}`)*/

/*let contador=Number(prompt("Indique un número entero: "))
while (contador >= 0){
    console.log(`${contador}`)
    --contador}
    console.log("¡¡¡Despegue!!!")*/

/* let contador=2
while (contador <= 50){
    console.log(`Repetición número ${contador}`)
    contador+=2
}*/
/* let numero = Number(prompt("Introduzca un numero"));
let contador = 0;
while (contador <= 10){
  console.log(`${numero}X${contador}=${numero * contador}`);
contador++;}*/
/*let numero = Number(prompt("Introduzca un número"))
let contador =1
let sumar= 0
while(contador<= numero){
console.log(`Vuelta: ${contador}
El suma o suma total ahora mismo vale ${suma}`)
suma+= contador*/

/*const CONTRASEÑA = "holaquetal";
let pedida = prompt("Indique la contraseña: ");
let contador = 3;
while (pedida !== CONTRASEÑA && contador > 0) {
  alert(`La contraseña es incorrecta, quedan ${contador} intentos`);
  pedida = prompt(
    "Introduce nuevamente la contraseñar",
  );
  contador--;
}
if (pedida == CONTRASEÑA) {
  alert("Acceso autorizado");
} else {
  alert("Agotaste los intentos");
}*/
let nombre = prompt("Indique su nombre: ");
let numerodnotas = Number(prompt("Cuantas notas quiere introducir: "));
let nota;
let sumatorio = 0;
let posicion = 1;
while (posicion <= numerodnotas) {
  nota = Number(prompt("Ingrese la nota: "));
  alert(`Nota ${posicion}: ${nota}`);
  sumatorio += nota;
  posicion++;
}
let media = sumatorio / numerodnotas;
alert(`nota media ${media.toFixed(2)}`);

document.getElementById("nombrehtml").innerHTML = `<strong>${nombre}</strong>`;
document.getElementById("nota").textContent =
  "Tengo " + numerodnotas + " notas";
document.getElementById("media").textContent = media.toFixed(2);
