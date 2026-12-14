# Comparativa de ejecución DOM: Chrome | Edge | Firefox

## 1. Cambios reflejados en el documento

No se han detectados cambios notables en los tres navegadores siguen exactamente suponiendo que se contruyen o se compila el dom de manera similar

## 2. Verificación de cambios

- **`obj_html.firstChild` y `childNodes[0]`**: Devuelve HEAD en los tres.
- **`obj_html.childNodes[1]`**: Devuelve #text en los tres.
- **`obj_html.lastChild` y `childNodes[2]`**: Devuelve BODY en los tres.
- **`<script>`**: Tambien lo devuelve correctamente .

## 2. Unico cambio notada

Lo unico notable seria que en edge se ignoran algunso saltos por defectos de la etiqueda <html>, y la escala en la que se muestran las letras los alerts
