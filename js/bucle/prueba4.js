/*Nombre: Miguel Ángel Martínez Pastrana
Fecha 17/12/2026
Módulo: MF0951 Integracón de componentes software en páginas web.
Unidad: UF1305 Programación con lenguaje de guión en páginas web.
Solicita al usuario diez números enteros.
Al finalizar, indica cuántos es positivos,
cuántos es negativos
y cuántos es iguales a cero.
Calcula también la suma de todos los números
introducidos.
Ejemplo de resultado:
===== RESULTADOS =====
Números positivos: 6
Números negativos: 3
Ceros: 1
Suma total: 28*/

let positivos = 0;
let negativos = 0;
let ceros=0
for (let i = 1; i <= 10; i++) {
  pedidos = prompt("Dame un número: ");
  if (pedidos > 0) {
    positivos++;
  }
  if (pedidos < 0) {
    negativos++;
  }else(pedidos=0)
ceros++}
console.log(`La cantidad de numeros positivos es: ${positivos}`);
console.log(`La cantidad de numeros negativos es: ${negativos}`);
console.log(`La cantidad de numeros iguales a 0 es: ${ceros}`)