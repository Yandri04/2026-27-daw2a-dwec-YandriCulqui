
    function anade() {
      let list = document.createElement("li");
      let contenido = document.createTextNode("Nuevo parrafo añadido");
      list.appendChild(contenido);
      document.getElementById("lista").appendChild(list);
    }

    function duplicar() {
      let listaPrincipal = document.getElementById("lista");
      let ulista = document.createElement("ul");

      for (const e of listaPrincipal.children) {
        let nuevoLi = document.createElement("li");
        nuevoLi.textContent = e.textContent;
        ulista.appendChild(nuevoLi);
      }
      document.body.appendChild(ulista);
    }
