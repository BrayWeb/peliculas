# ✅ Lista de Tareas - CRUD Completo

Un gestor de tareas completo con JSON Server, HTML5, Bootstrap 5 y JavaScript puro.

## 🌟 Características

### Funcionalidades Principales
- ✅ **Crear** tareas con título, descripción, prioridad y fecha límite
- 📖 **Leer** todas tus tareas con filtros
- ✏️ **Actualizar** cualquier aspecto de las tareas
- 🗑️ **Eliminar** tareas que ya no necesites
- ✔️ **Marcar como completada/pendiente** con un solo clic

### Características Avanzadas
- 🎯 **3 Niveles de prioridad**: Alta (roja), Media (amarilla), Baja (verde)
- 📅 **Fechas límite**: Establece cuándo debe completarse cada tarea
- ⚠️ **Alertas de vencimiento**: Ve qué tareas están vencidas
- 🔍 **Filtros**: Ver todas, solo pendientes o solo completadas
- 📊 **Estadísticas en tiempo real**: Total, pendientes, completadas y porcentaje de progreso
- 🎨 **Diseño responsivo**: Funciona en móviles, tablets y escritorio
- ⏰ **Ordenamiento inteligente**: Tareas pendientes primero, luego por fecha

## 📋 Requisitos

- Node.js instalado
- Navegador web moderno

## 🚀 Instalación

### Paso 1: Instalar JSON Server

```bash
npm install -g json-server
```

### Paso 2: Iniciar el servidor

En la carpeta del proyecto, ejecuta:

```bash
json-server --watch todo-db.json --port 3000
```

Deberías ver:
```
Resources
http://localhost:3000/tareas
```

### Paso 3: Abrir la aplicación

Abre el archivo `todo-index.html` en tu navegador.

## 📂 Estructura de Archivos

```
├── todo-index.html    # Interfaz de usuario
├── todo-app.js        # Lógica del CRUD
├── todo-db.json       # Base de datos
└── README.md          # Documentación
```

## 🎯 Cómo Usar

### Crear una Tarea
1. Completa el formulario:
   - **Título**: Nombre de la tarea (requerido)
   - **Prioridad**: Alta, Media o Baja
   - **Fecha límite**: Cuándo debe completarse
   - **Descripción**: Detalles adicionales (opcional)
2. Haz clic en "Guardar Tarea"

### Marcar como Completada
- Haz clic en el checkbox ✓ al lado de la tarea
- La tarea se marcará con una línea y se moverá al final

### Editar una Tarea
1. Haz clic en el botón azul (lápiz) 📝
2. El formulario se llenará con los datos actuales
3. Modifica lo que necesites
4. Haz clic en "Actualizar Tarea"

### Eliminar una Tarea
1. Haz clic en el botón rojo (basura) 🗑️
2. Confirma la eliminación

### Filtrar Tareas
Usa los botones superiores para filtrar:
- **Todas**: Muestra todas las tareas
- **Pendientes**: Solo las que faltan completar
- **Completadas**: Solo las terminadas

## 📊 Estadísticas

El panel superior muestra en tiempo real:
- **Total**: Número total de tareas
- **Pendientes**: Tareas sin completar
- **Completadas**: Tareas finalizadas
- **Progreso**: Porcentaje de completado

## 🎨 Prioridades

Las tareas se identifican visualmente por color:
- 🔴 **Alta**: Borde rojo - Urgente
- 🟡 **Media**: Borde amarillo - Normal
- 🟢 **Baja**: Borde verde - Puede esperar

## 💾 API REST Endpoints

JSON Server crea estos endpoints automáticamente:

### Obtener todas las tareas
```javascript
GET http://localhost:3000/tareas
```

### Obtener una tarea específica
```javascript
GET http://localhost:3000/tareas/:id
```

### Crear nueva tarea
```javascript
POST http://localhost:3000/tareas
Content-Type: application/json

{
  "titulo": "Aprender React",
  "descripcion": "Completar tutorial",
  "prioridad": "alta",
  "completada": false,
  "fecha": "2026-02-10"
}
```

### Actualizar tarea
```javascript
PUT http://localhost:3000/tareas/:id
Content-Type: application/json

{
  "titulo": "Aprender React",
  "descripcion": "Completar tutorial avanzado",
  "prioridad": "alta",
  "completada": true,
  "fecha": "2026-02-10"
}
```

### Eliminar tarea
```javascript
DELETE http://localhost:3000/tareas/:id
```

## 💡 Conceptos de JavaScript que Aprenderás

### 1. Fetch API
```javascript
// GET - Obtener datos
const response = await fetch(API_URL);
const tareas = await response.json();

// POST - Crear datos
await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tarea)
});

// PUT - Actualizar datos
await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tarea)
});

// DELETE - Eliminar datos
await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
});
```

### 2. Async/Await
```javascript
async function cargarTareas() {
    try {
        const response = await fetch(API_URL);
        const tareas = await response.json();
        mostrarTareas(tareas);
    } catch (error) {
        console.error('Error:', error);
    }
}
```

### 3. Array Methods
```javascript
// Filter - Filtrar elementos
const pendientes = tareas.filter(t => !t.completada);

// Map - Transformar elementos
const titulos = tareas.map(t => t.titulo);

// Sort - Ordenar elementos
tareas.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
```

### 4. DOM Manipulation
```javascript
// Crear elementos
const div = document.createElement('div');
div.className = 'card';
div.innerHTML = '<h5>Título</h5>';

// Agregar al DOM
document.getElementById('tasksList').appendChild(div);
```

### 5. Template Literals
```javascript
const html = `
    <div class="card">
        <h5>${tarea.titulo}</h5>
        <p>${tarea.descripcion}</p>
    </div>
`;
```

### 6. Event Listeners
```javascript
// Evento de formulario
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Procesar datos
});

// Evento onclick inline
<button onclick="eliminarTarea(${id})">Eliminar</button>
```

## ⚠️ Solución de Problemas

### Error: "Failed to fetch"
**Causa**: JSON Server no está ejecutándose
**Solución**: 
```bash
json-server --watch todo-db.json --port 3000
```

### Error: CORS
**Solución**: Usa Live Server en VS Code o inicia con:
```bash
json-server --watch todo-db.json --port 3000 --host 0.0.0.0
```

### Las tareas no se guardan
**Solución**: Verifica que `todo-db.json` tenga permisos de escritura

### El filtro no funciona
**Solución**: Asegúrate de hacer clic directamente en el botón de filtro

## 🎓 Mejoras Sugeridas

Para practicar más, puedes agregar:

1. **Búsqueda de tareas** por título o descripción
2. **Categorías o etiquetas** para organizar mejor
3. **Notificaciones** para tareas vencidas
4. **Modo oscuro** para trabajar de noche
5. **Exportar a PDF o CSV** tus tareas
6. **Arrastrar y soltar** para reordenar
7. **Subtareas** para tareas complejas
8. **Recordatorios** con notificaciones del navegador
9. **Almacenamiento local** como respaldo
10. **Gráficos** de productividad

## 📚 Recursos Adicionales

- [JSON Server Docs](https://github.com/typicode/json-server)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.3/)
- [Fetch API MDN](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)
- [JavaScript Async/Await](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/async_function)

## 🤝 Contribuciones

Este es un proyecto educativo. ¡Siéntete libre de modificarlo y mejorarlo!

---

**¡Disfruta organizando tus tareas!** 🚀✅

Si tienes preguntas o sugerencias, no dudes en experimentar con el código.
