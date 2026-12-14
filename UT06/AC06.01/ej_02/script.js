let obj_html = document.documentElement;
let obj_head = obj_html.firstChild;
let title = obj_head.querySelector("title").textContent;
alert("Soy el titulo del head: " + title);

//segunda forma de obtenerlo filtrando direcamente en el document
//apuntes examen solucion rapida
/* let title2F = document.querySelector("title").textContent;
alert("Soy el titulo del head obtenido de una forma distinta: " + title); */
