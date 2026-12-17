function crearFila(texto) {
  let fila = document.createElement("tr");

  let celda1 = document.createElement("td");
  celda1.textContent = texto;

  let celda2 = document.createElement("td");
  let botonE = document.createElement("button");
  botonE.textContent = "Eliminar";
  botonE.onclick = () => eliminarFila(fila);
  celda2.appendChild(botonE);

  let celda3 = document.createElement("td");
  let botonC = document.createElement("button");
  botonC.textContent = "Clonar";
  botonC.onclick = () => clonarFila(fila);
  celda3.appendChild(botonC);

  fila.appendChild(celda1);
  fila.appendChild(celda2);
  fila.appendChild(celda3);

  return fila;
}

function insertar() {
  const txtRecibido = document.getElementById("txtInTabla").value;
  let tabla = document.getElementById("tabla");

  let nuevaFila = crearFila(txtRecibido);
  tabla.appendChild(nuevaFila);

  document.getElementById("txtInTabla").value = "";
}

function eliminarFila(fila) {
  let tabla = document.getElementById("tabla");
  tabla.removeChild(fila);
}

function clonarFila(fila) {
  let textoOriginal = fila.firstElementChild.textContent;
  let copiaFila = crearFila(textoOriginal);
  fila.before(copiaFila);
}
