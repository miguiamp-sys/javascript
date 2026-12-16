/*let numero=10
while (numero<=5)
    numero++*/
//No muestra ningún resultado
/*let numero = 10
do{
    console.log(numero)
    numero++
} while (numero<= 5)

//RESULTADO: 10
*/
/*
let edad;
do {
  edad = Number(prompt("Introduce una edad entre 1 y 120"));
  if (isNaN(edad) || edad < 1 || edad > 120) {
    alert("La edad introducida no es válida");
  }
} while (isNaN(edad) || edad < 1 || edad > 120);
alert(`Tu edad es ${edad} años`);
*/
/*
let contraseña;
do {
  contraseña = prompt("Introduce una contraseña de 8 caracteres");
if (contraseña !==null && contraseña.length>8){
    alert("Bienvenido")}
} while (contraseña !== null && contraseña.length < 8);
if (contraseña !== null && contraseña.length < 8) alert("Contraseña no válida");
{alert ("No ha introducido ningún valor")}*/

let cara = 0;
let cruz = 1;
let contador = 0;
let lanzamiento;
do {
  lanzamiento = Math.floor(Math.random() * 2);
  contador += 1;
  if (lanzamiento === 0) {
    console.log(`Lanzamiento${contador}: cara`);
  } else {
    console.log(`Lanzamiento${contador}: cruz`);
  }
} while ((lanzamiento !== 1));
