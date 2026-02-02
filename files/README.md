# 🎬 CRUD de Películas con JSON Server

Este proyecto es un CRUD completo (Create, Read, Update, Delete) de películas usando:
- **JSON Server** - API REST falsa
- **HTML5** - Estructura
- **Bootstrap 5** - Estilos
- **JavaScript (Fetch API)** - Lógica

## 📋 Requisitos Previos

- Node.js instalado en tu computadora
- Un navegador web moderno

## 🚀 Instalación y Ejecución

### Paso 1: Instalar JSON Server

Abre tu terminal y ejecuta:

```bash
npm install -g json-server
```

### Paso 2: Iniciar el servidor

En la carpeta donde están los archivos, ejecuta:

```bash
json-server --watch db.json --port 3000
```

Verás un mensaje como:
```
Resources
http://localhost:3000/peliculas

Home
http://localhost:3000
```

### Paso 3: Abrir la aplicación

Abre el archivo `index.html` en tu navegador.

**IMPORTANTE:** Si tienes problemas de CORS, puedes:
- Usar Live Server en VS Code
- O ejecutar JSON Server con: `json-server --watch db.json --port 3000 --host 0.0.0.0`

## 🎯 Funcionalidades

### ✅ CREATE (Crear)
- Completa el formulario con título, año y género
- Haz clic en "Guardar Película"
- La película se agrega automáticamente a la lista

### 📖 READ (Leer)
- Al cargar la página, todas las películas se muestran
- Usa el botón "Actualizar" para recargar la lista

### ✏️ UPDATE (Actualizar)
- Haz clic en el botón azul (lápiz) de cualquier película
- El formulario se llena con los datos
- Modifica lo que necesites
- Haz clic en "Actualizar Película"

### 🗑️ DELETE (Eliminar)
- Haz clic en el botón rojo (basura) de cualquier película
- Confirma la eliminación
- La película se elimina de la base de datos

## 📂 Estructura de Archivos

```
├── index.html    # Interfaz de usuario
├── app.js        # Lógica del CRUD
├── db.json       # Base de datos (JSON Server)
└── README.md     # Este archivo
```

## 🔧 Cómo funciona

### API REST Endpoints

JSON Server crea automáticamente estos endpoints:

- `GET /peliculas` - Obtener todas las películas
- `GET /peliculas/:id` - Obtener una película específica
- `POST /peliculas` - Crear una nueva película
- `PUT /peliculas/:id` - Actualizar una película
- `DELETE /peliculas/:id` - Eliminar una película

### Ejemplo de peticiones

**Crear película:**
```javascript
fetch('http://localhost:3000/peliculas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        titulo: "Matrix",
        año: 1999,
        genero: "Ciencia Ficción"
    })
});
```

**Actualizar película:**
```javascript
fetch('http://localhost:3000/peliculas/1', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        titulo: "Matrix Reloaded",
        año: 2003,
        genero: "Ciencia Ficción"
    })
});
```

**Eliminar película:**
```javascript
fetch('http://localhost:3000/peliculas/1', {
    method: 'DELETE'
});
```

## 💡 Conceptos Aprendidos

1. **Fetch API** - Hacer peticiones HTTP
2. **Async/Await** - Manejar código asíncrono
3. **Métodos HTTP** - GET, POST, PUT, DELETE
4. **JSON** - Formato de intercambio de datos
5. **DOM Manipulation** - Crear elementos dinámicamente
6. **Bootstrap** - Framework CSS responsivo
7. **Event Listeners** - Manejar eventos del usuario

## ⚠️ Troubleshooting

**Problema:** "Error al cargar películas"
- **Solución:** Verifica que JSON Server esté ejecutándose en el puerto 3000

**Problema:** CORS Error
- **Solución:** Usa Live Server o inicia JSON Server con `--host 0.0.0.0`

**Problema:** Los cambios no se guardan
- **Solución:** Verifica que el archivo db.json tenga permisos de escritura

## 🎓 Próximos Pasos

Para mejorar este proyecto puedes:
- Agregar validaciones más complejas
- Implementar búsqueda y filtros
- Agregar paginación
- Subir imágenes de películas
- Agregar calificaciones con estrellas
- Implementar autenticación

## 📚 Recursos Adicionales

- [JSON Server Documentación](https://github.com/typicode/json-server)
- [Bootstrap Documentación](https://getbootstrap.com/docs/5.3/)
- [Fetch API MDN](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

---

¡Feliz aprendizaje! 🚀
