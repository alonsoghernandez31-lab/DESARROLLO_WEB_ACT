// Array (Arreglo) para las imágenes
const imagenes = [
  "https://media.istockphoto.com/id/1465157700/es/foto/un-semirremolque-de-color-rojo-brillante-acelera-en-una-carretera-de-dos-carriles-con-autos-en.jpg?s=612x612&w=0&k=20&c=n_xIsJmMT8tjs8UgXssmWZN2a7DeuiKlxRnTG_DntUE=",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs7arNCTvM66YDuCfF46mDyrGaFfCJE922qg&s",
  "https://www.shutterstock.com/image-illustration/american-style-truck-on-freeway-600nw-2515712115.jpg"
];

// Selección de elementos
const boton = document.getElementById("btn-cambiar");
const imageCard = document.getElementById("card-img");
const textoCard = document.getElementById("card-text");

let indice = 0;

boton.addEventListener("click", () => {
  indice++;

  if (indice >= imagenes.length) {
    indice = 0;
  }

  // Cambiar la imagen
  imageCard.src = imagenes[indice];
  textoCard.textContent = `Imagen ${indice + 1} de ${imagenes.length}`;
});