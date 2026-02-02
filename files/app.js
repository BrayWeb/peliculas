// ========================================
// CONFIGURACIÓN DE LA API
// ========================================
const API_URL = 'http://localhost:3000/peliculas';

// Elementos del DOM
const movieForm = document.getElementById('movieForm');
const moviesList = document.getElementById('moviesList');
const emptyState = document.getElementById('emptyState');
const movieCount = document.getElementById('movieCount');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

// ========================================
// CARGAR PELÍCULAS AL INICIAR LA PÁGINA
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    cargarPeliculas();
});

// ========================================
// READ - OBTENER TODAS LAS PELÍCULAS
// ========================================
async function cargarPeliculas() {
    try {
        // Hacer petición GET al servidor
        const response = await fetch(API_URL);
        const peliculas = await response.json();
        
        // Actualizar contador
        movieCount.textContent = peliculas.length;
        
        // Mostrar/ocultar estado vacío
        if (peliculas.length === 0) {
            moviesList.innerHTML = '';
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            mostrarPeliculas(peliculas);
        }
    } catch (error) {
        console.error('Error al cargar películas:', error);
        mostrarAlerta('Error al cargar las películas. Asegúrate de que JSON Server esté ejecutándose.', 'danger');
    }
}

// ========================================
// MOSTRAR PELÍCULAS EN EL DOM
// ========================================
function mostrarPeliculas(peliculas) {
    moviesList.innerHTML = '';
    
    peliculas.forEach(pelicula => {
        const movieCard = document.createElement('div');
        movieCard.className = 'col-12';
        movieCard.innerHTML = `
            <div class="card movie-card">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <h5 class="card-title mb-1">${pelicula.titulo}</h5>
                            <p class="card-text text-muted mb-0">
                                <i class="bi bi-calendar-event"></i> ${pelicula.año} • 
                                <i class="bi bi-tag"></i> ${pelicula.genero}
                            </p>
                        </div>
                        <div class="btn-group" role="group">
                            <button class="btn btn-sm btn-outline-primary" onclick="editarPelicula(${pelicula.id})">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" onclick="eliminarPelicula(${pelicula.id}, '${pelicula.titulo}')">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        moviesList.appendChild(movieCard);
    });
}

// ========================================
// CREATE/UPDATE - MANEJAR ENVÍO DEL FORMULARIO
// ========================================
movieForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Obtener valores del formulario
    const pelicula = {
        titulo: document.getElementById('titulo').value,
        año: parseInt(document.getElementById('año').value),
        genero: document.getElementById('genero').value
    };
    
    const movieId = document.getElementById('movieId').value;
    
    try {
        if (movieId) {
            // UPDATE - Actualizar película existente
            await actualizarPelicula(movieId, pelicula);
        } else {
            // CREATE - Crear nueva película
            await crearPelicula(pelicula);
        }
        
        // Limpiar formulario y recargar lista
        limpiarFormulario();
        cargarPeliculas();
        
    } catch (error) {
        console.error('Error al guardar película:', error);
        mostrarAlerta('Error al guardar la película', 'danger');
    }
});

// ========================================
// CREATE - CREAR NUEVA PELÍCULA
// ========================================
async function crearPelicula(pelicula) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(pelicula)
    });
    
    if (response.ok) {
        mostrarAlerta('¡Película agregada exitosamente!', 'success');
    } else {
        throw new Error('Error al crear película');
    }
}

// ========================================
// UPDATE - ACTUALIZAR PELÍCULA
// ========================================
async function actualizarPelicula(id, pelicula) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(pelicula)
    });
    
    if (response.ok) {
        mostrarAlerta('¡Película actualizada exitosamente!', 'info');
    } else {
        throw new Error('Error al actualizar película');
    }
}

// ========================================
// EDITAR - CARGAR DATOS EN EL FORMULARIO
// ========================================
async function editarPelicula(id) {
    try {
        // Obtener datos de la película
        const response = await fetch(`${API_URL}/${id}`);
        const pelicula = await response.json();
        
        // Llenar el formulario con los datos
        document.getElementById('movieId').value = pelicula.id;
        document.getElementById('titulo').value = pelicula.titulo;
        document.getElementById('año').value = pelicula.año;
        document.getElementById('genero').value = pelicula.genero;
        
        // Cambiar el título del formulario
        formTitle.textContent = 'Editar Película';
        submitBtn.innerHTML = '<i class="bi bi-save"></i> Actualizar Película';
        cancelBtn.style.display = 'block';
        
        // Scroll al formulario
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
    } catch (error) {
        console.error('Error al cargar película para editar:', error);
        mostrarAlerta('Error al cargar la película', 'danger');
    }
}

// ========================================
// DELETE - ELIMINAR PELÍCULA
// ========================================
async function eliminarPelicula(id, titulo) {
    // Confirmación antes de eliminar
    if (!confirm(`¿Estás seguro de eliminar "${titulo}"?`)) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            mostrarAlerta('¡Película eliminada exitosamente!', 'warning');
            cargarPeliculas();
        } else {
            throw new Error('Error al eliminar película');
        }
    } catch (error) {
        console.error('Error al eliminar película:', error);
        mostrarAlerta('Error al eliminar la película', 'danger');
    }
}

// ========================================
// LIMPIAR FORMULARIO
// ========================================
function limpiarFormulario() {
    movieForm.reset();
    document.getElementById('movieId').value = '';
    formTitle.textContent = 'Agregar Nueva Película';
    submitBtn.innerHTML = '<i class="bi bi-save"></i> Guardar Película';
    cancelBtn.style.display = 'none';
}

// Evento del botón cancelar
cancelBtn.addEventListener('click', limpiarFormulario);

// ========================================
// MOSTRAR ALERTAS
// ========================================
function mostrarAlerta(mensaje, tipo) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${tipo} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto-cerrar después de 3 segundos
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}
