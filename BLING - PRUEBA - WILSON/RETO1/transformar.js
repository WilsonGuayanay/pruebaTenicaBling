// Se puede cambiar el nombre
const nombre = "Ana María Pérez"


const transformarNombre = (nombreCompleto) => {
  let limpio = nombreCompleto.trim();
  let partes = limpio.toLowerCase().split(/\s+/);

  let usuario = partes.join('.');
  let identificador = partes.join('-');
  let bienPresentado = partes
    .map(p => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ');

  console.log("Usuarioo: ", usuario);
  console.log("Separado por guiones: ", identificador);
  console.log("Nombre: ", bienPresentado);
};

transformarNombre(nombre);
