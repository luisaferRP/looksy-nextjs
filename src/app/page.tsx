"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Phone, Mail, MessageCircle } from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface User {
  id: string
  email: string
  name: string
}

interface Service {
  id: string
  title: string
  description: string
  category: string
  contactInfo: string
  userId: string
  userEmail: string
  createdAt: string
}

const CATEGORY_LABELS: Record<string, string> = {
  unas: "Uñas",
  cabello: "Cabello",
  maquillaje: "Maquillaje",
  "cuidado-facial": "Cuidado Facial",
}

const CATEGORY_COLORS: Record<string, string> = {
  unas: "bg-pink-100 text-pink-800 border-pink-200",
  cabello: "bg-purple-100 text-purple-800 border-purple-200",
  maquillaje: "bg-rose-100 text-rose-800 border-rose-200",
  "cuidado-facial": "bg-green-100 text-green-800 border-green-200",
}

// Sample services for demo purposes
const SAMPLE_SERVICES: Service[] = [
  {
    id: "sample-1",
    title: "Manicura y Pedicura Premium",
    description:
      "Servicio completo de uñas con esmaltado semipermanente, diseños personalizados y tratamiento hidratante. Productos de alta calidad y técnicas profesionales.",
    category: "unas",
    contactInfo: "WhatsApp: +57 300 123 4567",
    userId: "sample-user-1",
    userEmail: "maria@example.com",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  },
  {
    id: "sample-2",
    title: "Corte y Peinado Moderno",
    description:
      "Cortes de cabello modernos y peinados para toda ocasión. Especialista en tendencias actuales y asesoría de imagen personalizada.",
    category: "cabello",
    contactInfo: "Teléfono: +57 301 987 6543",
    userId: "sample-user-2",
    userEmail: "carlos@example.com",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
  },
  {
    id: "sample-3",
    title: "Maquillaje para Eventos",
    description:
      "Maquillaje profesional para bodas, quinceañeros y eventos especiales. Incluye prueba previa y productos de larga duración.",
    category: "maquillaje",
    contactInfo: "Email: ana.makeup@gmail.com",
    userId: "sample-user-3",
    userEmail: "ana@example.com",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
  },
  {
    id: "sample-4",
    title: "Limpieza Facial Profunda",
    description:
      "Tratamiento facial completo con limpieza profunda, exfoliación y mascarillas hidratantes. Ideal para todo tipo de piel.",
    category: "cuidado-facial",
    contactInfo: "WhatsApp: +57 302 456 7890",
    userId: "sample-user-4",
    userEmail: "lucia@example.com",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
  },
]

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null)
  const [services, setServices] = useState<Service[]>([])
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  useEffect(() => {
    // Check if user is authenticated
    const userData = localStorage.getItem("looksy_user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Load services from localStorage
    const storedServices = JSON.parse(localStorage.getItem("looksy_services") || "[]")

    // Combine stored services with sample services, removing duplicates
    const allServices = [...storedServices]
    SAMPLE_SERVICES.forEach((sampleService) => {
      if (!allServices.find((service) => service.id === sampleService.id)) {
        allServices.push(sampleService)
      }
    })

    // Sort by creation date (newest first)
    allServices.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    setServices(allServices)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("looksy_user")
    setUser(null)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Hace menos de 1 hora"
    if (diffInHours < 24) return `Hace ${diffInHours} hora${diffInHours > 1 ? "s" : ""}`

    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `Hace ${diffInDays} día${diffInDays > 1 ? "s" : ""}`

    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 flex-1">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold mb-4">Descubre Servicios de Belleza</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conecta con profesionales de la belleza en tu área. Encuentra el servicio perfecto para ti.
          </p>
        </div>

        {/* Services Grid */}
        {services.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Dialog key={service.id}>
                <DialogTrigger asChild>
                  <Card className="cursor-pointer hover:shadow-lg transition-shadow duration-200 border-2 hover:border-primary/20">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg font-serif line-clamp-2">{service.title}</CardTitle>
                        <Badge variant="secondary" className={`${CATEGORY_COLORS[service.category]} shrink-0`}>
                          {CATEGORY_LABELS[service.category]}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{formatDate(service.createdAt)}</p>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="line-clamp-3">{service.description}</CardDescription>
                      <div className="mt-4 text-sm text-primary font-medium">Toca para ver contacto →</div>
                    </CardContent>
                  </Card>
                </DialogTrigger>

                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-serif">{service.title}</DialogTitle>
                    <DialogDescription>
                      <Badge variant="secondary" className={`${CATEGORY_COLORS[service.category]} mb-3`}>
                        {CATEGORY_LABELS[service.category]}
                      </Badge>
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Descripción</h4>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Información de Contacto</h4>
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                        {service.contactInfo.toLowerCase().includes("whatsapp") && (
                          <MessageCircle className="w-4 h-4 text-green-600" />
                        )}
                        {service.contactInfo.toLowerCase().includes("teléfono") && (
                          <Phone className="w-4 h-4 text-primary" />
                        )}
                        {service.contactInfo.toLowerCase().includes("email") && (
                          <Mail className="w-4 h-4 text-primary" />
                        )}
                        <span className="text-sm font-medium">{service.contactInfo}</span>
                      </div>
                    </div>

                    <div className="text-xs text-muted-foreground">Publicado {formatDate(service.createdAt)}</div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
              <Plus className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-serif font-semibold mb-2">No hay servicios publicados aún</h3>
            <p className="text-muted-foreground mb-6">Sé el primero en publicar un servicio de belleza</p>
            {user ? (
              <Link href="/publicar-servicio">
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Publicar Primer Servicio
                </Button>
              </Link>
            ) : (
              <Link href="/register">
                <Button className="gap-2">Registrarse para Publicar</Button>
              </Link>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
