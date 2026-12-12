# 🛡️ SOC War Room · Portfolio TA05 (Noelia Jover · ASIX1B)

Portfolio personal para**TA05 (HTML, CSS, JS)** de Llenguatge de Marques (0373) .

## 📂 Estructura del Proyecto

- `index.html`: Centro de Mando SOC con mapa de nodos interactivo, 2 expedientes destacados, log en vivo y formulario de contacto (`method="POST"`).
- `proyecto1.html`: Detalle del Expediente 01 (Analizador de Incidencias Python/XML).
- `proyecto2.html`: Detalle del Expediente 02 (Red Segura 3 Routers & ACLs).
- `proyectos.html`: Listado completo con filtro dinámico en JavaScript.
- `style.css`: Estilos externos con diseño responsive y modo Alerta Roja.
- `script.js`:
  1. Botón **Simular Ataque** (cambia toda la interfaz de Seguro a Alerta Crítica).
  2. **Log SOC en vivo** automático.
  3. **Validación del formulario POST** + **Filtro de proyectos**.

## 🌳 Árbol de Etiquetas HTML (desde `<main>` en `index.html`)
```text
<main>
 ├── <div>
 │    ├── <section class="card">
 │    │    ├── <h1>
 │    │    ├── <p>
 │    │    └── <div class="node-map"> (<a> nodos conectados)
 │    └── <article class="card">
 │         ├── <h2>
 │         └── <div class="projects-grid">
 │              ├── <div class="folder"> (Expediente 01 -> proyecto1.html)
 │              └── <div class="folder"> (Expediente 02 -> proyecto2.html)
 └── <aside>
      └── <div class="card">
           ├── <h2> + <div id="soc-log">
           └── <h2> + <form method="POST">
```
