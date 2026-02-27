/* =====================================================
   TASKFLOW - APLICACIÓN DE GESTIÓN DE TAREAS
   Programación Avanzada en JavaScript
   ===================================================== */

/*
Accesibilidad:
Mensajes claros y estructura simple para lectores de pantalla.
*/

// ---------- CLASE TAREA ----------
class Tarea {
  constructor(id, descripcion) {
    this.id = id;
    this.descripcion = descripcion;
    this.estado = 'pendiente';
    this.fechaCreacion = new Date().toLocaleString();
  }

  cambiarEstado = () => {
    this.estado = this.estado === 'pendiente' ? 'completada' : 'pendiente';
  };
}

// ---------- CLASE GESTOR DE TAREAS ----------
class GestorTareas {
  constructor() {
    this.tareas = [];
  }

  agregarTarea(descripcion) {
    const nueva = new Tarea(Date.now(), descripcion);
    this.tareas.push(nueva);
    this.guardar();
  }

  eliminarTarea(id) {
    this.tareas = this.tareas.filter(t => t.id !== id);
    this.guardar();
  }

  cambiarEstado(id) {
    const tarea = this.tareas.find(t => t.id === id);
    if (tarea) tarea.cambiarEstado();
    this.guardar();
  }

  guardar() {
    localStorage.setItem('tareas', JSON.stringify(this.tareas));
  }

  cargar() {
    const datos = JSON.parse(localStorage.getItem('tareas')) || [];
    this.tareas = datos.map(t => new Tarea(t.id, t.descripcion));
  }
}

// ---------- INSTANCIAS Y DOM ----------
const gestor = new GestorTareas();
gestor.cargar();

const formulario = document.getElementById('formulario');
const lista = document.getElementById('lista-tareas');

// ---------- EVENTOS ----------
formulario.addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('tarea');

  setTimeout(() => {
    gestor.agregarTarea(input.value);
    mostrarTareas();
    input.value = '';
    alert('Tarea agregada correctamente');
  }, 1000);
});

function mostrarTareas() {
  lista.innerHTML = '';

  gestor.tareas.forEach(({ id, descripcion, estado }) => {
    const li = document.createElement('li');
    li.textContent = `${descripcion} - Estado: ${estado}`;

    const btnEstado = document.createElement('button');
    btnEstado.textContent = 'Cambiar estado';
    btnEstado.onclick = () => {
      gestor.cambiarEstado(id);
      mostrarTareas();
    };

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.onclick = () => {
      gestor.eliminarTarea(id);
      mostrarTareas();
    };

    li.append(btnEstado, btnEliminar);
    lista.appendChild(li);
  });
}

// ---------- ASINCRONÍA ----------
setInterval(() => {
  console.log(`Total de tareas: ${gestor.tareas.length}`);
}, 5000);

// ---------- CONSUMO DE API ----------
async function obtenerTareasAPI() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=3');
    const data = await response.json();
    console.log('Tareas desde API:', data);
  } catch (error) {
    console.error('Error al consumir API', error);
  }
}

obtenerTareasAPI();
mostrarTareas();