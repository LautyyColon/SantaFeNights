// Estado de la aplicación
let eventos = [
  {
    id: "1",
    categoria: "Música en Vivo",
    nombre: "Noche de Jazz",
    descripcion: "Una velada íntima con los mejores músicos de jazz de la ciudad",
    horario: "2024-01-15T22:00",
    precio: "$2500",
    fechaCreacion: "2024-01-15",
  },
  {
    id: "2",
    categoria: "Fiesta Temática",
    nombre: "Retro Night 80s",
    descripcion: "Volvé a los 80s con la mejor música y ambiente de la época",
    horario: "2024-01-10T23:00",
    precio: "$3000",
    fechaCreacion: "2024-01-10",
  },
]

let eventoEditando = null

// Elementos del DOM
const eventsList = document.getElementById("eventsList")
const eventModal = document.getElementById("eventModal")
const eventForm = document.getElementById("eventForm")
const createEventBtn = document.getElementById("createEventBtn")
const cancelBtn = document.getElementById("cancelBtn")
const logoutBtn = document.getElementById("logoutBtn")
const modalTitle = document.getElementById("modalTitle")
const modalDescription = document.getElementById("modalDescription")
const submitBtn = document.getElementById("submitBtn")

// Campos del formulario
const categoriaInput = document.getElementById("categoria")
const nombreInput = document.getElementById("nombre")
const descripcionInput = document.getElementById("descripcion")
const horarioInput = document.getElementById("horario")
const precioInput = document.getElementById("precio")

// Formatear fecha y hora
function formatearFechaHora(fechaHora) {
  if (!fechaHora) return ""
  const fecha = new Date(fechaHora)
  return fecha.toLocaleString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
}

// Actualizar estadísticas
function actualizarEstadisticas() {
  document.getElementById("totalEventos").textContent = eventos.length
  document.getElementById("eventosActivos").textContent = eventos.length

  const categorias = new Set(eventos.map((e) => e.categoria))
  document.getElementById("totalCategorias").textContent = categorias.size
}

// Renderizar eventos
function renderizarEventos() {
  if (eventos.length === 0) {
    eventsList.innerHTML = `
            <div class="empty-state">
                <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <p style="color: var(--sf-text-secondary)">No tenés eventos creados aún</p>
                <p style="font-size: 0.875rem; color: var(--sf-text-muted)">Creá tu primer evento para comenzar</p>
            </div>
        `
    return
  }

  eventsList.innerHTML = eventos
    .map(
      (evento) => `
        <div class="event-card">
            <div class="event-content">
                <div class="event-info">
                    <div class="event-meta">
                        <span class="event-badge">${evento.categoria}</span>
                        <span class="event-price">${evento.precio}</span>
                    </div>
                    <h3 class="event-title">${evento.nombre}</h3>
                    <p class="event-description">${evento.descripcion}</p>
                    <div class="event-details">
                        <span class="event-detail">
                            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            ${formatearFechaHora(evento.horario)}
                        </span>
                        <span>Creado: ${new Date(evento.fechaCreacion).toLocaleDateString("es-AR")}</span>
                    </div>
                </div>
                <div class="event-actions">
                    <button class="btn btn-outline" onclick="editarEvento('${evento.id}')">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="btn btn-outline btn-delete" onclick="eliminarEvento('${evento.id}')">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Abrir modal
function abrirModal(evento = null) {
  eventoEditando = evento

  if (evento) {
    modalTitle.textContent = "Editar Evento"
    modalDescription.textContent = "Modifica los detalles del evento"
    submitBtn.textContent = "Actualizar Evento"

    categoriaInput.value = evento.categoria
    nombreInput.value = evento.nombre
    descripcionInput.value = evento.descripcion
    horarioInput.value = evento.horario
    precioInput.value = evento.precio
  } else {
    modalTitle.textContent = "Crear Nuevo Evento"
    modalDescription.textContent = "Completa la información del nuevo evento"
    submitBtn.textContent = "Crear Evento"

    eventForm.reset()
  }

  eventModal.classList.add("active")
}

// Cerrar modal
function cerrarModal() {
  eventModal.classList.remove("active")
  eventForm.reset()
  eventoEditando = null
}

// Editar evento
function editarEvento(id) {
  const evento = eventos.find((e) => e.id === id)
  if (evento) {
    abrirModal(evento)
  }
}

// Eliminar evento
function eliminarEvento(id) {
  if (confirm("¿Estás seguro de que querés eliminar este evento?")) {
    eventos = eventos.filter((e) => e.id !== id)
    renderizarEventos()
    actualizarEstadisticas()
  }
}

// Manejar envío del formulario
eventForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const categoria = categoriaInput.value
  const nombre = nombreInput.value
  const descripcion = descripcionInput.value
  const horario = horarioInput.value
  let precio = precioInput.value

  if (!categoria || !nombre || !horario || !precio) {
    alert("Por favor completá todos los campos obligatorios")
    return
  }

  // Asegurar que el precio tenga el signo $
  if (!precio.startsWith("$")) {
    precio = "$" + precio
  }

  if (eventoEditando) {
    // Actualizar evento existente
    const index = eventos.findIndex((e) => e.id === eventoEditando.id)
    if (index !== -1) {
      eventos[index] = {
        ...eventos[index],
        categoria,
        nombre,
        descripcion,
        horario,
        precio,
      }
    }
  } else {
    // Crear nuevo evento
    const nuevoEvento = {
      id: Date.now().toString(),
      categoria,
      nombre,
      descripcion,
      horario,
      precio,
      fechaCreacion: new Date().toISOString().split("T")[0],
    }
    eventos.push(nuevoEvento)
  }

  renderizarEventos()
  actualizarEstadisticas()
  cerrarModal()
})

// Formatear precio mientras se escribe
precioInput.addEventListener("input", (e) => {
  let value = e.target.value

  // Remover caracteres no numéricos excepto $
  value = value.replace(/[^0-9$]/g, "")

  // Asegurar que $ esté al principio
  if (value && !value.startsWith("$")) {
    value = "$" + value.replace(/\$/g, "")
  }

  e.target.value = value
})

// Event listeners
createEventBtn.addEventListener("click", () => abrirModal())
cancelBtn.addEventListener("click", cerrarModal)
logoutBtn.addEventListener("click", () => {
  if (confirm("¿Estás seguro de que querés cerrar sesión?")) {
    window.location.href = "index.html"
  }
})

// Cerrar modal al hacer clic en el overlay
document.querySelector(".modal-overlay").addEventListener("click", cerrarModal)

// Inicializar
renderizarEventos()
actualizarEstadisticas()
