/*---------------------------------------------------------------------
Nombre: Miguel Ángel Martínez Pastrana
Fecha: 10/12/2026
Módulo: MF0951- Integración de componentes software en páginas web
Unidad: UF1305- Programación con lenguajes de guión en páginas web
-----------------------------------------------------------------------
Analizamos un archivo:
Solicita el nombre de un archivo, incluida su extensión.
Obtén por separado el nombre y la extensión.
Utiliza lastIndexOf() para localizar el último punto, y
a que el nombre del archivo podría contener variaos.
-----------------------------------------------------------------------
Ejemplo de resultado:
Archivo: vacaciones.2026.jpg
Nombre: vacaciones.2026
Extensión: jpg
Es una imagen JPG: true
Es una imagen PNG: false
Es una imagen SVG: false
Es una imagen WEB: false
---------------------------------------------------------------------*/
let archivo=prompt("Archivo: ").trim();
console.log("Nombre del archivo: "+archivo);
let ubiextension=archivo.lastIndexOf(".");
let nombre = archivo.substring(0,ubiextension)
console.log("Nombre: "+nombre)
let extension = archivo.substring(ubiextension +1)
console.log("Extension: "+extension)
