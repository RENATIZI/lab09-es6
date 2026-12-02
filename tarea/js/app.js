import { curso, estudiantes } from './datos.js';
import reporte from './calculos.js';

// Spread de objeto y de arreglo (reemplaza Object.assign y concat)
const nuevo = { ...estudiantes[0], nombre: "Ana María" };
const todos = [...estudiantes, nuevo];

// Mostrar en consola
console.log(`Curso: ${curso}`);
todos.forEach((est) => {
  console.log(reporte(est));
});

// Mostrar en la página HTML (<ul id="reportes">)
const listaReportes = document.getElementById("reportes");
if (listaReportes) {
  listaReportes.innerHTML = todos
    .map((est) => `<li>${reporte(est)}</li>`)
    .join("");
}