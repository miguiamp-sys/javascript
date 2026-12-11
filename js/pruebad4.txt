/*---------------------------------------------------------------------
Nombre: Miguel Ángel Martínez Pastrana
Fecha: 4/12/2026
Módulo: MF0951- Integración de componentes software en páginas web
Unidad: UF1305- Programación con lenguajes de guión en páginas web
-----------------------------------------------------------------------
Solicita el nombre de una persona y el número de pasos que ha realizado durante cinco días.
Calcula el total de pasos, la media diaria, el mayor y el menos número de pasos realizados en un día y la diferencia entre ambos
Suponiendo que cada paso equivale a o,75metros, calcula la distancia total recorrida en kilómetros*/

let nombre = prompt("Indique su nombre: ");
let lunes = Number(prompt("Indique sus pasos el día lunes: "));
let martes = Number(prompt("Indique sus pasos el día martes: "));
let miercoles = Number(prompt("Indique sus pasos el día miercoles: "));
let jueves = Number(prompt("Indique sus pasos el día jueves: "));
let viernes = Number(prompt("Indique sus pasos el viernes: "));
let totpas = lunes + martes + miercoles + jueves + viernes;
let media = (lunes + martes + miercoles + jueves + viernes) / 5;
let maximo = Math.max(lunes, martes, miercoles, jueves, viernes);
let min = Math.min(lunes, martes, miercoles, jueves, viernes);
let dif = (maximo-min)
let disrec = (totpas*0.00075).toFixed(2)
console.log(`
    ========ACTIVIDAD FÍSICA========
    Participante: ${nombre}

    Lunes: ${lunes} pasos
    Martes: ${martes} pasos
    Miercoles: ${miercoles} pasos
    Jueves: ${jueves} pasos
    Viernes: ${viernes} pasos
    ---------------------------------
    Total de pasos: ${totpas}
    Media diaria: ${media}
    Máximo diario: ${maximo}
    Minimo diario: ${min}
    Diferencia: ${dif}
    Distancia recorrida: ${disrec}km
    ---------------------------------
`)