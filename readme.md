# Inventario de Productos

Proyecto desarrollado para la Guia 3 del Trimestre 2 del programa ADSO (SENA). 
Sistema web que permite registrar, listar, buscar, filtrar, ordenar y calcular 
estadisticas de un inventario de productos, usando arreglos de objetos y JSON.

## Como ejecutar el proyecto

1. Descarga o clona esta carpeta.
2. Abre el archivo `index.html` en tu navegador (doble clic, o usando la extension Live Server de VS Code).
3. No requiere instalar nada adicional, funciona solo con HTML, CSS y JavaScript.

## Funcionalidades

- **Registro de productos**: formulario con validaciones (campos vacios, precio mayor a cero, stock no negativo).
- **Listado dinamico**: los productos se muestran automaticamente en una tabla.
- **Busqueda**: filtra productos por nombre a medida que se escribe.
- **Filtros**: 
  - Ver productos con stock bajo (menos de 5 unidades).
  - Ver productos disponibles (stock mayor a 0).
  - Mostrar todos los productos otra vez.
- **Ordenamiento**: ordena los productos de menor a mayor precio.
- **Estadisticas**: calcula el valor total del inventario (precio x stock de cada producto, sumado con `reduce`).
- **JSON**: convierte el arreglo de productos a JSON (`JSON.stringify`) y lo recupera de vuelta a objetos JavaScript (`JSON.parse`), mostrando ambos resultados en la consola del navegador.

## Estructura del proyecto
inventario-productos/
│
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
└── app.js

## Tecnologias usadas

- HTML5
- CSS3
- JavaScript (vanilla, sin frameworks ni librerias externas)

## Metodos de arreglos usados

- `push()` para agregar productos.
- `forEach()` para recorrer y mostrar los productos en la tabla.
- `filter()` para busqueda y filtros.
- `sort()` para ordenar por precio.
- `reduce()` para calcular el valor total del inventario.

## Control de versiones

Este proyecto usa Git para el control de versiones. El repositorio incluye un 
archivo `.gitignore` y un historial de commits describiendo cada avance del 
proyecto.

## Autor

MIGUEL ANGEL POLANIA - SENA