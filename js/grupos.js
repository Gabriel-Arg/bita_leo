// Arma una tarjeta por cada grupo (libro, temática...) que exista en la lista de publicaciones.
// La página que se abre al tocar la tarjeta se indica en el HTML, con data-lista.

const contenedor = document.querySelector('.box_hijo_2');
const paginaLista = contenedor.dataset.lista;

// Cuenta cuántas publicaciones tiene cada grupo, en el orden en que aparecen
const conteo = new Map();
publicaciones.forEach(function (pub) {
    conteo.set(pub.grupo, (conteo.get(pub.grupo) || 0) + 1);
});

// Una tarjeta por grupo
conteo.forEach(function (cantidad, grupo) {
    const tarjeta = document.createElement('a');
    tarjeta.className = 'card';
    tarjeta.href = paginaLista + '?grupo=' + encodeURIComponent(grupo);

    const imagen = document.createElement('div');
    imagen.className = 'card_imagen';
    imagen.textContent = 'Imagen';

    const nombre = document.createElement('div');
    nombre.className = 'card_capitulo';
    nombre.textContent = grupo;

    const detalle = document.createElement('div');
    detalle.className = 'card_titulo';
    detalle.textContent = cantidad === 1 ? '1 reflexión' : cantidad + ' reflexiones';

    tarjeta.append(imagen, nombre, detalle);
    contenedor.appendChild(tarjeta);
});