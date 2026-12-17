function elimina() {
  let listaChicas = document.getElementById("listaChicas");
  listaChicas.removeChild(listaChicas.lastElementChild);

  if (listaChicas.children.length === 0) {
    document.getElementById("btn").disabled = true;
  }
}

function anade() {
  let listaChicas = document.getElementById("listaChicas");
  let list = document.createElement("li");

  let contenido = document.createTextNode(
    listaChicas.lastElementChild.textContent,
  );

  list.appendChild(contenido);
  document.getElementById("listachicos").appendChild(list);

  elimina();
}
