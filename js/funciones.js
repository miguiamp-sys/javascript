/*function saludar(nombre) {
  console.log("Hola " + nombre + "! Bienvenida al curso de JavaScript");
}
let minombre = prompt("dime tu nombre");
saludar(minombre);
saludar("Carlos");
let misegundonombre = prompt("Cual es tu nombre");
saludar(misegundonombre);
*/
/*
function mostrarCabecera() {
  console.log(`
===============================
            CABECERA        
===============================
`);
}
mostrarCabecera();
*/
/*
function lanzarDado(){
    console.log(Math.floor(Math.random()*6)+1)
}for(let i=1; i<=5; i++){
    lanzarDado()
}*/
let numero1= Number(prompt("Dime el primer número"))
let numero2= Number(prompt("Dime el segundo número"))
switch(opcion){
    case 1:
    numero1= Number(prompt("Dime el primer número"))
    numero2= Number(prompt("Dime el segundo número"))
    sumar()
    break
    case 2:
    numero1= Number(prompt("Dime el primer número"))
    numero2= Number(prompt("Dime el segundo número"))
    restar()
    break
    case 3:
    numero1= Number(prompt("Dime el primer número"))
    numero2= Number(prompt("Dime el segundo número"))
    multiplicar()
    break
    case 4:
    numero1= Number(prompt("Dime el primer número"))
    numero2= Number(prompt("Dime el segundo número"))
    dividir()
    break
}
function sumar(a, b) {
  alert(`La suma de los números da: ${a + b}`);
}
function restar(a, b) {
  alert(`La resta de los números da: ${a - b}`);
}
function sumar(a, b) {
  alert(`La multiplicacion de los números da: ${a * b}`);
}
function sumar(a, b) {
  if (b == 0) {
    alert("No se puede dividir entre cero");
  } else {
    alert(`La division de los números da: ${a / b}`);
  }
}
