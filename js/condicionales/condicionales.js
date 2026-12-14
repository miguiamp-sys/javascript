/*let continuar = confirm("*¿Deseas continuar?");
console.log ("Has elegido: "+continuar)
if (continuar) {
    alert("Has decidido continuar");
}
console.log ("Fin del programa");*/

/*let edad = Number(prompt("Introduce tu edad"));
if (edad >= 18) {
    alert("Eres mayor de edad")
}
console.log("Fin del programa")*/

/*let edad = Number(prompt("Introduce tu edad"));
if (edad < 18) {
  alert("Eres menor de edad");
}
console.log("Fin del programa");*/

/*let altura = Number(prompt("Introduce tu altura"));
if (altura >= 140) {
    alert("Puede subir a la atraccion")
}
console.log("Fin del programa")*/

/*
let dinero = Number(prompt("Introduce tu gasto"));
let descuento = 0;

if (dinero >= 100) {
    alert("Aplica descuento del 10 %")
    descuento=(dinero*0.1).toFixed(2)
};
let preciofinal = dinero-descuento
alert(`
    Importe original:${dinero+" €"}
    Importe aplicado:${descuento+" €"}
    Importe original:${preciofinal+" €"}`)
console.log("Fin del programa")*/

/*let numero = Number(prompt("Indique un número entero: "))
if (numero % 2 === 0){console.log("Es par")}
if (numero % 2 !== 0){console.log("Es inpar")}
console.log(`Numero introducido:${numero}`)*/

/*let numeroran=Math.floor(Math.random*5)+1
console.log(`Numero secreto: ${numeroran}`)
let numero = Number(prompt("Adivina el número: "))
if (numero==numeroran){alert ("Felicidades, esta correcto")}
console.log(`Numero secreto: `)*/

let contraseña1=prompt("Introduce una contraseña: ")
let contraseña2=prompt("Confirme su contraseña: ")
if (contraseña1 === contraseña2)
    alert("acceso concedido")
if (contraseña1 !== contraseña2)
    alert("acceso denegado")