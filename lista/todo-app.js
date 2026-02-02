// ========================================
// CONFIGURACIÓN DE LA API
// ========================================
const API_URL = 'http://localhost:3000/tareas';

// Variable para almacenar el filtro actual
let filtroActual = 'todas';

// Elementos del DOM
const taskForm = document.getElementById('taskForm');
const tasksList = document.getElementById('tasksList');
const emptyState = document.getElementById('emptyState');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

// ========================================
// CARGAR TAREAS AL INICIAR LA PÁGINA
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    cargarTareas();
    establecerFechaMinima();
});

// ========================================
// ESTABLECER FECHA MÍNIMA (HOY)
// ========================================
function establecerFechaMinima() {
    const hoy = new Date().toISOString().split('T')[0];
    document.getElementById('fecha').value = hoy;
    document.getElementById('fecha').min = hoy;
}

// ========================================
// READ - OBTENER TODAS LAS TAREAS
// ========================================
async function cargarTareas() {
    try {
        const response = await fetch(API_URL);
        const tareas = await response.json();
        
        // Actualizar estadísticas
        actualizarEstadisticas(tareas);
        
        // Filtrar y mostrar tareas
        const tareasFiltradas = aplicarFiltro(tareas);
        
        if (tareasFiltradas.length === 0) {
            tasksList.innerHTML = '';
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            mostrarTareas(tareasFiltradas);
        }
    } catch (error) {
        console.error('Error al cargar tareas:', error);
        mostrarAlerta('Error al cargar las tareas. Asegúrate de que JSON Server esté ejecutándose.', 'danger');
    }
}

// ========================================
// ACTUALIZAR ESTADÍSTICAS
// ========================================
function actualizarEstadisticas(tareas) {
    const total = tareas.length;
    const completadas = tareas.filter(t => t.completada).length;
    const pendientes = total - completadas;
    const porcentaje = total > 0 ? Math.round((completadas / total) * 100) : 0;
    
    document.getElementById('totalTareas').textContent = total;
    document.getElementById('tareasPendientes').textContent = pendientes;
    document.getElementById('tareasCompletadas').textContent = completadas;
    document.getElementById('porcentajeCompletado').textContent = porcentaje + '%';
}

// ========================================
// APLICAR FILTRO
// ========================================
function aplicarFiltro(tareas) {
    switch(filtroActual) {
        case 'pendientes':
            return tareas.filter(t => !t.completada);
        case 'completadas':
            return tareas.filter(t => t.completada);
        default:
            return tareas;
    }
}

// ========================================
// FILTRAR TAREAS (BOTONES)
// ========================================
function filtrarTareas(filtro) {
    filtroActual = filtro;
    
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.filter-btn').classList.add('active');
    
    // Recargar tareas con el filtro
    cargarTareas();
}

// ========================================
// MOSTRAR TAREAS EN EL DOM
// ========================================
function mostrarTareas(tareas) {
    tasksList.innerHTML = '';
    
    // Ordenar por fecha y prioridad
    tareas.sort((a, b) => {
        // Primero las no completadas
        if (a.completada !== b.completada) {
            return a.completada ? 1 : -1;
        }
        // Luego por fecha
        return new Date(a.fecha) - new Date(b.fecha);
    });
    
    tareas.forEach(tarea => {
        const taskCard = document.createElement('div');
        taskCard.className = 'mb-3';
        
        // Determinar si la fecha ya pasó
        const fechaLimite = new Date(tarea.fecha);
        const hoy = new Date();
        const estaVencida = fechaLimite < hoy && !tarea.completada;
        
        taskCard.innerHTML = `
            <div class="card task-card prioridad-${tarea.prioridad} ${tarea.completada ? 'completada' : ''}">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start">
                        <div class="flex-grow-1">
                            <div class="d-flex align-items-center mb-2">
                                <div class="form-check me-3">
                                    <input 
                                        class="form-check-input" 
                                        type="checkbox" 
                                        ${tarea.completada ? 'checked' : ''}
                                        onchange="toggleCompletada(${tarea.id}, ${!tarea.completada})"
                                        style="cursor: pointer; width: 20px; height: 20px;">
                                </div>
                                <div>
                                    <h5 class="card-title mb-1">${tarea.titulo}</h5>
                                    <span class="badge badge-prioridad-${tarea.prioridad} me-2">
                                        ${tarea.prioridad.toUpperCase()}
                                    </span>
                                    ${estaVencida ? '<span class="badge bg-danger">¡VENCIDA!</span>' : ''}
                                </div>
                            </div>
                            
                            ${tarea.descripcion ? `<p class="card-text text-muted mb-2">${tarea.descripcion}</p>` : ''}
                            
                            <small class="text-muted">
                                <i class="bi bi-calendar-event"></i> 
                                ${formatearFecha(tarea.fecha)}
                            </small>
                        </div>
                        
                        <div class="btn-group-vertical" role="group">
                            <button 
                                class="btn btn-sm btn-outline-primary" 
                                onclick="editarTarea(${tarea.id})"
                                title="Editar">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button 
                                class="btn btn-sm btn-outline-danger" 
                                onclick="eliminarTarea(${tarea.id}, '${tarea.titulo}')"
                                title="Eliminar">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        tasksList.appendChild(taskCard);
    });
}

// ========================================
// FORMATEAR FECHA
// ========================================
function formatearFecha(fechaStr) {
    const fecha = new Date(fechaStr + 'T00:00:00');
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    return fecha.toLocaleDateString('es-ES', opciones);
}

// ========================================
// TOGGLE COMPLETADA
// ========================================
async function toggleCompletada(id, completada) {
    try {
        // Obtener la tarea actual
        const response = await fetch(`${API_URL}/${id}`);
        const tarea = await response.json();
        
        // Actualizar solo el campo completada
        tarea.completada = completada;
        
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(tarea)
        });
        
        cargarTareas();
        
    } catch (error) {
        console.error('Error al actualizar tarea:', error);
        mostrarAlerta('Error al actualizar el estado de la tarea', 'danger');
    }
}

// ========================================
// CREATE/UPDATE - MANEJAR ENVÍO DEL FORMULARIO
// ========================================
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Obtener valores del formulario
    const tarea = {
        titulo: document.getElementById('titulo').value,
        descripcion: document.getElementById('descripcion').value,
        prioridad: document.getElementById('prioridad').value,
        fecha: document.getElementById('fecha').value,
        completada: false
    };
    
    const taskId = document.getElementById('taskId').value;
    
    try {
        if (taskId) {
            // UPDATE - Actualizar tarea existente
            // Primero obtenemos la tarea para mantener el estado de completada
            const response = await fetch(`${API_URL}/${taskId}`);
            const tareaActual = await response.json();
            tarea.completada = tareaActual.completada;
            
            await actualizarTarea(taskId, tarea);
        } else {
            // CREATE - Crear nueva tarea
            await crearTarea(tarea);
        }
        
        // Limpiar formulario y recargar lista
        limpiarFormulario();
        cargarTareas();
        
    } catch (error) {
        console.error('Error al guardar tarea:', error);
        mostrarAlerta('Error al guardar la tarea', 'danger');
    }
});

// ========================================
// CREATE - CREAR NUEVA TAREA
// ========================================
async function crearTarea(tarea) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(tarea)
    });
    
    if (response.ok) {
        mostrarAlerta('¡Tarea creada exitosamente! 🎉', 'success');
    } else {
        throw new Error('Error al crear tarea');
    }
}

// ========================================
// UPDATE - ACTUALIZAR TAREA
// ========================================
async function actualizarTarea(id, tarea) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(tarea)
    });
    
    if (response.ok) {
        mostrarAlerta('¡Tarea actualizada exitosamente! ✅', 'info');
    } else {
        throw new Error('Error al actualizar tarea');
    }
}

// ========================================
// EDITAR - CARGAR DATOS EN EL FORMULARIO
// ========================================
async function editarTarea(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const tarea = await response.json();
        
        // Llenar el formulario
        document.getElementById('taskId').value = tarea.id;
        document.getElementById('titulo').value = tarea.titulo;
        document.getElementById('descripcion').value = tarea.descripcion;
        document.getElementById('prioridad').value = tarea.prioridad;
        document.getElementById('fecha').value = tarea.fecha;
        
        // Cambiar el título del formulario
        formTitle.textContent = 'Editar Tarea';
        submitBtn.innerHTML = '<i class="bi bi-save"></i> Actualizar Tarea';
        cancelBtn.style.display = 'block';
        
        // Scroll al formulario
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
    } catch (error) {
        console.error('Error al cargar tarea para editar:', error);
        mostrarAlerta('Error al cargar la tarea', 'danger');
    }
}

// ========================================
// DELETE - ELIMINAR TAREA
// ========================================
async function eliminarTarea(id, titulo) {
    if (!confirm(`¿Estás seguro de eliminar la tarea "${titulo}"?`)) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            mostrarAlerta('¡Tarea eliminada! 🗑️', 'warning');
            cargarTareas();
        } else {
            throw new Error('Error al eliminar tarea');
        }
    } catch (error) {
        console.error('Error al eliminar tarea:', error);
        mostrarAlerta('Error al eliminar la tarea', 'danger');
    }
}

// ========================================
// LIMPIAR FORMULARIO
// ========================================
function limpiarFormulario() {
    taskForm.reset();
    document.getElementById('taskId').value = '';
    formTitle.textContent = 'Agregar Nueva Tarea';
    submitBtn.innerHTML = '<i class="bi bi-save"></i> Guardar Tarea';
    cancelBtn.style.display = 'none';
    establecerFechaMinima();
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
    alertDiv.style.minWidth = '300px';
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
