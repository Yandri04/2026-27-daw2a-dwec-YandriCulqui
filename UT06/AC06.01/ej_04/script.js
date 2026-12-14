function recorrerArbolDOM(nodo) {
  alert(
    "Nombre del nodo: " +
      nodo.nodeName +
      "\nTipo de nodo : " +
      nodo.nodeType +
      "\nValor: " +
      nodo.nodeValue,
  );

  if (nodo.hasChildNodes()) {
    for (let i = 0; i < nodo.childNodes.length; i++) {
      recorrerArbolDOM(nodo.childNodes[i]);
    }
  }
}

window.addEventListener("load", function () {
  recorrerArbolDOM(document);
});
