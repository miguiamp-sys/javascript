/*let texto=prompt("Ingresa un texto: ");
console.log(texto.length);
console.log(texto.toUpperCase());
console.log(texto.toLocaleLowerCase());
console.log(texto.charAt(0));
console.log(texto[texto.length-1])
*/

/*let nombre=prompt("Ingrese su nombre: ")
let apellidos=prompt("Indique sus apellidos: ")
let localidad=prompt("Indique su localidad: ")
console.log("Nombre: "+nombre.trim().toUpperCase());
console.log("Apellidos: "+apellidos.trim().toUpperCase());
console.log("Localidad: "+localidad.trim().toUpperCase());*/

/*
let nombre=prompt("Indique su nombre: ")
let apellido1=prompt("Indique su primer apellido: ")
let apellido2=prompt("Indique su segundo apellido: ")
console.log("Iniciales: "nombre.trim().toUpperCase(0).charAt(0)+"."+apellido1.trim().toUpperCase(0).charAt(0)+"."+apellido2.trim().toUpperCase(0).charAt(0));
*/

/*
let nombre=prompt("Indique su nombre: ")
let apellido=prompt("Indique su apellido: ")
console.log("Usuario: "+nombre.trim().toLowerCase().substring(0,3)+apellido.trim().toLowerCase().substring(0,3))*/

/*
let frase = prompt("Indique la frase que requiere: ");
let palabra = prompt("Indique la palabra que desea buscar: ");
let palabraformateada=palabra.toLowerCase();
let fraseformateada=frase.toLowerCase();
let exito = fraseformateada.includes(palabraformateada);
let primera = fraseformateada.indexOf(palabraformateada);
let ultima = fraseformateada.lastIndexOf(palabraformateada)
console.log("Esta es la frase: " + frase);
console.log("Esta es la palabra a buscar: " + palabra);
(exito)
  ? console.log("La palabra si aparece")
  : console.log("La palabra no aparece");


  
(primera == -1)
  ? console.log("La palabra no está: ")
  : console.log("La palabra está en la posición: "+primera);

(primera == ultima)
    ?console.log("Solo hay una aparición: "+primera)
    :console.log("La ultima aparicion empieza en: "+ultima);*/

/*let correo=prompt("Indique su correo electrónico: ").trim().toLowerCase();
console.log("Correo: "+correo);
let arroba=correo.indexOf("@");
let last_dominio=correo.lastIndexOf(".");
medio = correo.substring(arroba+1,last_dominio);
console.log("Usuario: "+correo.slice(0,arroba));
console.log("Dominio: "+correo.slice(arroba,+1));
console.log("Tipo de correo: "+medio);*/

/*EJERCICIO 10

let tarjeta=prompt("Indique el número de su tarjeta de crédito: ")
let numerosecreto="************"+tarjeta.substring(0,11)
console.log("El número de tarjeta es: "+numerosecreto)*/

/*EJERCICIO 11*/
let nombre=prompt("Introduce nombre del producto: ").trim();
let categorias=prompt("Introduce caregoria: ").trim();
let cat=categorias.toUpperCase().substring(0,3);
let nom=nombre.toUpperCase().substring(0,3);
let n1=Math.floor(Math.random()*10);
let n2=Math.floor(Math.random()*10);
let n3=Math.floor(Math.random()*10);
let n4=Math.floor(Math.random()*10);
console.log(cat+"-"+nom+"-"+n1+n2+n3+n4)