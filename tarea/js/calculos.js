// Arrow function con parámetro rest
export const promedio = (...notas) => {
  const suma = notas.reduce((acc, nota) => acc + nota, 0);
  return suma / notas.length;
};

// Arrow function con parámetro por defecto
export const estado = (nota, minima = 13) => (nota >= minima ? "Aprobado" : "Desaprobado");

// Exportación por defecto con desestructuración, spread y template literals
const reporte = ({ nombre, notas }) => {
  const prom = promedio(...notas);
  return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

export default reporte;