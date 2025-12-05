"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Trash2, Edit, Plus, Calendar, MapPin, Users, LogOut } from "lucide-react"

interface Event {
  id: string
  categoria: string
  nombre: string
  descripcion: string
  horario: string
  precio: string
  fechaCreacion: string
}

export default function OrganizadoresPage() {
  const [eventos, setEventos] = useState<Event[]>([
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
  ])

  const [eventoEditando, setEventoEditando] = useState<Event | null>(null)
  const [modalAbierto, setModalAbierto] = useState(false)
  const [formData, setFormData] = useState({
    categoria: "",
    nombre: "",
    descripcion: "",
    horario: "",
    precio: "",
  })

  const categorias = [
    "Música en Vivo",
    "Fiesta Temática",
    "Stand Up Comedy",
    "Karaoke",
    "Baile",
    "Cena Show",
    "Evento Privado",
    "Otro",
  ]

  const formatearFechaHora = (fechaHora: string) => {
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

  const resetForm = () => {
    setFormData({
      categoria: "",
      nombre: "",
      descripcion: "",
      horario: "",
      precio: "",
    })
    setEventoEditando(null)
  }

  const abrirModal = (evento?: Event) => {
    if (evento) {
      setEventoEditando(evento)
      setFormData({
        categoria: evento.categoria,
        nombre: evento.nombre,
        descripcion: evento.descripcion,
        horario: evento.horario,
        precio: evento.precio,
      })
    } else {
      resetForm()
    }
    setModalAbierto(true)
  }

  const cerrarModal = () => {
    setModalAbierto(false)
    resetForm()
  }

  const guardarEvento = () => {
    if (!formData.categoria || !formData.nombre || !formData.horario || !formData.precio) {
      alert("Por favor completá todos los campos obligatorios")
      return
    }

    const precioConSigno = formData.precio.startsWith("$") ? formData.precio : `$${formData.precio}`

    if (eventoEditando) {
      // Editar evento existente
      setEventos(
        eventos.map((evento) =>
          evento.id === eventoEditando.id ? { ...evento, ...formData, precio: precioConSigno } : evento,
        ),
      )
    } else {
      // Crear nuevo evento
      const nuevoEvento: Event = {
        id: Date.now().toString(),
        ...formData,
        precio: precioConSigno,
        fechaCreacion: new Date().toISOString().split("T")[0],
      }
      setEventos([...eventos, nuevoEvento])
    }

    cerrarModal()
  }

  const eliminarEvento = (id: string) => {
    if (confirm("¿Estás seguro de que querés eliminar este evento?")) {
      setEventos(eventos.filter((evento) => evento.id !== id))
    }
  }

  const cerrarSesion = () => {
    if (confirm("¿Estás seguro de que querés cerrar sesión?")) {
      // Aquí iría la lógica para cerrar sesión
      window.location.href = "/"
    }
  }

  const handlePrecioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value

    // Remove any non-numeric characters except $
    value = value.replace(/[^0-9$]/g, "")

    // Ensure $ is at the beginning
    if (value && !value.startsWith("$")) {
      value = "$" + value.replace(/\$/g, "")
    }

    setFormData({ ...formData, precio: value })
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <header className="border-b border-[#374151] bg-[#1a1a1a]">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-[#ff6b35] text-xl font-bold">SANTA FE</span>
                <div className="flex flex-col">
                  <div className="h-0.5 w-6 bg-[#ff6b35]"></div>
                  <div className="h-0.5 w-6 bg-[#ff6b35] mt-1"></div>
                </div>
                <span className="text-[#ff6b35] text-xl font-bold">NIGHTS</span>
              </div>
              <div className="h-6 w-px bg-[#374151]"></div>
              <h1 className="text-xl font-semibold text-white">Panel de Organizadores</h1>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="bg-[#ff6b35] text-white hover:bg-[#ff6b35]/90">Sesión Activa</Badge>
              <Button
                onClick={cerrarSesion}
                variant="outline"
                size="sm"
                className="border-[#374151] text-[#d1d5db] hover:bg-[#374151] bg-transparent"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-[#1a1a1a] border-[#374151]">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-[#ff6b35]" />
                <div>
                  <p className="text-sm text-[#d1d5db]">Total Eventos</p>
                  <p className="text-2xl font-bold text-white">{eventos.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a1a] border-[#374151]">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-[#ff6b35]" />
                <div>
                  <p className="text-sm text-[#d1d5db]">Eventos Activos</p>
                  <p className="text-2xl font-bold text-white">{eventos.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a1a] border-[#374151]">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-[#ff6b35]" />
                <div>
                  <p className="text-sm text-[#d1d5db]">Categorías</p>
                  <p className="text-2xl font-bold text-white">{new Set(eventos.map((e) => e.categoria)).size}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Events List */}
          <div className="flex-1">
            <Card className="bg-[#1a1a1a] border-[#374151]">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">Mis Eventos</CardTitle>
                    <CardDescription className="text-[#d1d5db]">Gestiona todos tus eventos desde aquí</CardDescription>
                  </div>
                  <Dialog open={modalAbierto} onOpenChange={setModalAbierto}>
                    <DialogTrigger asChild>
                      <Button onClick={() => abrirModal()} className="bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Crear Evento
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px] bg-[#1a1a1a] border-[#374151]">
                      <DialogHeader>
                        <DialogTitle className="text-white">
                          {eventoEditando ? "Editar Evento" : "Crear Nuevo Evento"}
                        </DialogTitle>
                        <DialogDescription className="text-[#d1d5db]">
                          {eventoEditando
                            ? "Modifica los detalles del evento"
                            : "Completa la información del nuevo evento"}
                        </DialogDescription>
                      </DialogHeader>

                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="categoria" className="text-white">
                              Categoría *
                            </Label>
                            <Select
                              value={formData.categoria}
                              onValueChange={(value) => setFormData({ ...formData, categoria: value })}
                            >
                              <SelectTrigger className="bg-[#0a0a0a] border-[#374151] text-white">
                                <SelectValue placeholder="Seleccionar categoría" />
                              </SelectTrigger>
                              <SelectContent className="bg-[#1a1a1a] border-[#374151]">
                                {categorias.map((cat) => (
                                  <SelectItem key={cat} value={cat} className="text-white focus:bg-[#374151]">
                                    {cat}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="precio" className="text-white">
                              Precio *
                            </Label>
                            <Input
                              id="precio"
                              placeholder="$2500"
                              value={formData.precio}
                              onChange={handlePrecioChange}
                              className="bg-[#0a0a0a] border-[#374151] text-white placeholder:text-[#9ca3af]"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="nombre" className="text-white">
                            Nombre del Evento *
                          </Label>
                          <Input
                            id="nombre"
                            placeholder="Ej: Noche de Jazz"
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                            className="bg-[#0a0a0a] border-[#374151] text-white placeholder:text-[#9ca3af]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="horario" className="text-white">
                            Fecha y Hora de Inicio *
                          </Label>
                          <Input
                            id="horario"
                            type="datetime-local"
                            value={formData.horario}
                            onChange={(e) => setFormData({ ...formData, horario: e.target.value })}
                            className="bg-[#0a0a0a] border-[#374151] text-white placeholder:text-[#9ca3af]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="descripcion" className="text-white">
                            Descripción
                          </Label>
                          <Textarea
                            id="descripcion"
                            placeholder="Describe tu evento..."
                            value={formData.descripcion}
                            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                            rows={3}
                            className="bg-[#0a0a0a] border-[#374151] text-white placeholder:text-[#9ca3af]"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="outline"
                          onClick={cerrarModal}
                          className="border-[#374151] text-[#d1d5db] hover:bg-[#374151] bg-transparent"
                        >
                          Cancelar
                        </Button>
                        <Button onClick={guardarEvento} className="bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white">
                          {eventoEditando ? "Actualizar" : "Crear"} Evento
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eventos.length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="h-12 w-12 mx-auto mb-4 text-[#9ca3af]" />
                      <p className="text-[#d1d5db]">No tenés eventos creados aún</p>
                      <p className="text-sm text-[#9ca3af]">Creá tu primer evento para comenzar</p>
                    </div>
                  ) : (
                    eventos.map((evento) => (
                      <Card key={evento.id} className="bg-[#0a0a0a] border-[#374151] hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <Badge className="bg-[#ff6b35] text-white">{evento.categoria}</Badge>
                                <span className="text-sm text-[#9ca3af]">{evento.precio}</span>
                              </div>

                              <h3 className="text-lg font-semibold mb-2 text-white">{evento.nombre}</h3>

                              <p className="text-sm mb-2 text-[#d1d5db]">{evento.descripcion}</p>

                              <div className="flex items-center space-x-4 text-sm text-[#9ca3af]">
                                <span className="flex items-center">
                                  <Calendar className="h-4 w-4 mr-1" />
                                  {formatearFechaHora(evento.horario)}
                                </span>
                                <span>Creado: {new Date(evento.fechaCreacion).toLocaleDateString()}</span>
                              </div>
                            </div>

                            <div className="flex space-x-2 ml-4">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => abrirModal(evento)}
                                className="border-[#374151] text-[#d1d5db] hover:bg-[#374151]"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => eliminarEvento(evento.id)}
                                className="border-[#374151] text-red-400 hover:bg-red-900/20"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
