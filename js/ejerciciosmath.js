/*console.log(Math.PI)//Número PI;
console.log(Math.sqrt(25))//Averiguar la raíz cuadrada;
console.log(Math.pow(5,2))//Elevar potencia
console.log(Math.max(1,2,3,10))//Averiguar número más alto y por consecuente min mas bajo;
console.log(Math.round(2.6))//Redondear al número más proximo;
console.log(Math.floor(4.8))//Redondear al numero mas bajo y respeta los negativos;
console.log(Math.trunc(4.8))//Redondear al numero mas bajo y solo coje los numeros enteros;
console.log(Math.random()*10);//Numero aleatorio

let numero1 = Math.floor(Math.random()*10);
console.log(numero1);
/*let numero = Math.round(Math.random()*10)
console.log(numero)
let numero2 = Math.floor(Math.random())*10+1;
console.log(numero2);
let dado= Math.floor(Math.random()*6)+1;
console.log(dado);

let minimo =20;
let maximo=50;
let numero3 = Math.floor(Math.random()*(maximo-minimo +1))+minimo;
console.log(numero3);


let numero4 = 12.56789;
console.log(numero4.toFixed(0));
console.log(numero4.toFixed(1));
console.log(numero4.toFixed(2));
console.log(numero4.toFixed(3));*/

/*console.log("======EJERCICIO1======")

let original =Number(prompt("Dame un número decimal: "))
console.log("Numero original es: "+original)
console.log("Math.round: "+Math.round(original))
console.log("Math.floor: "+Math.floor(original))
console.log("Math.ceil: "+Math.ceil(original))
console.log("Math.trunc: "Math.trunc(original))*/

/*console.log("======EJERCICIO2======")

let numero=Number(prompt("Introduce un número: "))

console.log("Ejemplo de resultado")
console.log("Numero: "+numero)
console.log("Cuadrado: "+Math.pow(numero,2))
console.log("Cubo: "+Math.pow(numero,3))
console.log("Raíz cuadrada: "+Math.sqrt(numero).toFixed(2))
console.log("Raíz cubica: "+Math.cbrt(numero).toFixed(2))*/

/*console.log("======EJERCICIO3======")

let nombre=(prompt("Introduzca su nombre: "))
let nota1=Number(prompt("Introduce primera nota: "))
let nota2=Number(prompt("Introduce segunda nota: "))
let nota3=Number(prompt("Introduce tercera nota: "))
let nota4=Number(prompt("Introduce cuarta nota: "))
let alta=Math.max(nota1,nota2,nota3,nota4)
let baja=Math.min(nota1,nota2,nota3,nota4)
let media= (nota1+nota2+nota3+nota4)/4
console.log("Buenas estimado/a: " +nombre)
console.log("Sus notas son: " +nota1+","+nota2+","+nota3+","+nota4)
console.log("Sus notas son: " +nota1+","+nota2+","+nota3+","+nota4)
console.log("Su nota máxima es: " +alta)
console.log("Su nota minima es: " +baja)
console.log("Su diferencia es: " +(alta-baja))
console.log("Su nota media es: " +media.toFixed(2))*/

/*console.log("======EJERCICIO4======")

let cordoba=Number(prompt("¿Que temperatura hace en granada?"))
let granada=Number(prompt("¿Que temperatura hace en granada?"))
console.log("Córdoba: "+cordoba+"º")
console.log("Granada: "+granada+"º")
console.log("Diferencia: "+Math.abs(cordoba-granada))*/

/*
console.log("======EJERCICIO5======")

let numero1=Math.floor(Math.random()*6)+1
let numero2=Math.floor(Math.random()*6)+1
let numero3=Math.floor(Math.random()*6)+1

console.log("Primer dado: "+numero1)
console.log("Segundo dado: "+numero2)
console.log("Tercer dado: "+numero3)
console.log("Puntuacion total: "+(numero1+numero2+numero3))
console.log("Puntuación máxima: "+Math.max(numero1,numero2,numero3))
console.log("Puntuación mínima: "+Math.min(numero1,numero2,numero3))
*/

/*let numeromin=Number(prompt("Indique el número mínimo que requiera: "));
let numeromax=Number(prompt("Indique el número máximo que requiera: "));
let numero1 = Math.floor(Math.random() * (numeromax-numeromin+1)+numeromin);
let numero2 = Math.floor(Math.random() * (numeromax-numeromin+1)+numeromin);
let numero3 = Math.floor(Math.random() * (numeromax-numeromin+1)+numeromin);
console.log(numero1);
console.log(numero2);
console.log(numero3);*/

/*let Excursion=Number(prompt("Cuantas personas asisten: "));
let bus=50;
let autobúsnec=Math.ceil(Excursion/bus)
let plazadis=autobúsnec*bus;
let plazasli=plazadis-Excursion
console.log("Personas del autobus: "+Excursion)
console.log("Plazas por autobus: "+bus)
console.log("Numero de autobuses: "+autobúsnec)
console.log("Plazas totales: "+plazadis)
console.log("Plaza disponibles: "+plazasli)*/
let segundospedidos=Number(prompt("Indique los segundos que quirara calcular: "))
let minutos=Math.floor(segundospedidos/60)
let segundos=segundospedidos%60
let horas= Math.floor(minutos/60)
let minutosres=minutos%60
console.log("Horas: "+horas)
console.log("Minutos: "+minutosres)
console.log("Segundos: "+segundos)