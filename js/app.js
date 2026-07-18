// Arreglo donde vamos a guardar todos los productos
const productos = [];

// Contador para generar un id unico por producto
let contadorId = 1;

// Referencias a los elementos del HTML
const inputNombre = document.querySelector('#nombre');
const inputCategoria = document.querySelector('#categoria');
const inputPrecio = document.querySelector('#precio');
const inputStock = document.querySelector('#stock');
const btnAgregar = document.querySelector('#btnAgregar');

// Evento: cuando el usuario da clic en "Agregar producto"
btnAgregar.addEventListener('click', () => {

    const nombre = inputNombre.value.trim();
    const categoria = inputCategoria.value.trim();
    const precio = inputPrecio.value;
    const stock = inputStock.value;

    // Validaciones basicas
    if (nombre === '' || categoria === '') {
        alert('Por favor completa el nombre y la categoria');
        return;
    }

    if (precio === '' || Number(precio) <= 0) {
        alert('El precio debe ser mayor que cero');
        return;
    }

    if (stock === '' || Number(stock) < 0) {
        alert('El stock no puede ser negativo');
        return;
    }

    // Creamos el objeto producto
    const producto = {
        id: contadorId++,
        nombre: nombre,
        categoria: categoria,
        precio: Number(precio),
        stock: Number(stock)
    };

    // Lo agregamos al arreglo
    productos.push(producto);

    // Limpiamos los inputs
    inputNombre.value = '';
    inputCategoria.value = '';
    inputPrecio.value = '';
    inputStock.value = '';

    // Actualizamos la vista
    mostrarProductos();
    calcularValorTotal();

    console.log('Producto agregado:', producto);
});

// Funcion que dibuja la tabla con los productos actuales
function mostrarProductos(lista = productos) {
    const tbody = document.querySelector('#tablaProductos tbody');
    tbody.innerHTML = '';

    lista.forEach((producto) => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${producto.id}</td>
            <td>${producto.nombre}</td>
            <td>${producto.categoria}</td>
            <td>$${producto.precio}</td>
            <td>${producto.stock}</td>
        `;
        tbody.appendChild(fila);
    });
}

// Referencia al input de busqueda
const inputBuscador = document.querySelector('#buscador');

// Evento: se ejecuta cada vez que el usuario escribe algo
inputBuscador.addEventListener('input', () => {
    const texto = inputBuscador.value.trim().toLowerCase();

    const resultado = productos.filter((producto) =>
        producto.nombre.toLowerCase().includes(texto)
    );

    mostrarProductos(resultado);
});

// Referencias a los botones de filtro
const btnStockBajo = document.querySelector('#btnStockBajo');
const btnDisponibles = document.querySelector('#btnDisponibles');
const btnMostrarTodos = document.querySelector('#btnMostrarTodos');

// Filtro: productos con stock bajo (menos de 5 unidades)
btnStockBajo.addEventListener('click', () => {
    const stockBajo = productos.filter((producto) => producto.stock < 5);
    mostrarProductos(stockBajo);
});

// Filtro: productos disponibles (con stock mayor a 0)
btnDisponibles.addEventListener('click', () => {
    const disponibles = productos.filter((producto) => producto.stock > 0);
    mostrarProductos(disponibles);
});

// Quitar filtros y mostrar todos los productos otra vez
btnMostrarTodos.addEventListener('click', () => {
    mostrarProductos();
});

// Referencia al boton de ordenar
const btnOrdenar = document.querySelector('#btnOrdenar');

// Ordenar productos de menor a mayor precio
btnOrdenar.addEventListener('click', () => {
    const productosOrdenados = [...productos].sort((a, b) => a.precio - b.precio);
    mostrarProductos(productosOrdenados);
});

// Referencia al parrafo donde se muestra el valor total
const valorTotalTexto = document.querySelector('#valorTotal');

// Funcion que calcula y muestra el valor total del inventario
function calcularValorTotal() {
    const total = productos.reduce((suma, producto) => {
        return suma + (producto.precio * producto.stock);
    }, 0);

    valorTotalTexto.textContent = `Valor total del inventario: $${total}`;
}

// Referencia al boton de JSON
const btnJSON = document.querySelector('#btnJSON');

// Evento: convierte el arreglo de productos a JSON y lo muestra en consola
btnJSON.addEventListener('click', () => {
    const productosJSON = JSON.stringify(productos);
    console.log('Productos convertidos a JSON:');
    console.log(productosJSON);

    const productosRecuperados = JSON.parse(productosJSON);
    console.log('Productos recuperados desde JSON:');
    console.log(productosRecuperados);
});