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
/*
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
} while ((lanzamiento !== 1));*/
/*
let nombre;
let precio;
let contador = 0;
let acumulador = 0;
do {
  nombre = prompt("Indique el nombre del producto");
  precio = Number(prompt("Introduzca el precio: "));
  contador++;
  acumulador = acumulador + precio;
  continuar = confirm("¿Desea añadir mas productos?");
  document.getElementById("compra").innerHTML+=`<p>${nombre}: ${precio.toFixed(2)}</p>`
} while (continuar);
document.getElementById("compra").innerHTML+=`<p>======================================</p>
<p> Total de productos: ${contador}</p>
<p> Precio total:  ${acumulador.toFixed(2)}</p>`*/
/*
let contador = 5;
let secreto = Math.floor(Math.random() * 20) + 1;
alert(secreto);
let introducido;
do {
  introducido = prompt("Introduzca un número: ");
  console.log(introducido);
  if (introducido !== null) {
    contador--;

    if (introducido > secreto) {
      alert(`El número secreto es mayor. Te quedan ${contador} intentos`);
    } else if (introducido < secreto) {
      alert(`El número secreto es mayor. Te quedan ${contador} intentos`);
    } else {
      alert("Lo adivinaste");
    }
  }
} while (introducido !== null && contador > 0 && introducido != secreto);*/

let saldoinicial = 500;
let opcion;
let cantidad;
let ingreso = 0;
let retirada = 0;
let totalingreso