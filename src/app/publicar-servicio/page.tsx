"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft } from "lucide-react"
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

const CATEGORIES = [
  { value: "unas", label: "Uñas" },
  { value: "cabello", label: "Cabello" },
  { value: "maquillaje", label: "Maquillaje" },
  { value: "cuidado-facial", label: "Cuidado Facial" },
]

export default function PublicarServicioPage() {
  const [user, setUser] = useState<User | null>(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [contactInfo, setContactInfo] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Check if user is authenticated
    const userData = localStorage.getItem("looksy_user")
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      // Redirect to login if not authenticated
      router.push("/login")
    }
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setSuccess(false)

    // Validation
    if (!title.trim()) {
      setError("El título del servicio es requerido")
      setIsLoading(false)
      return
    }

    if (title.length > 100) {
      setError("El título no puede exceder 100 caracteres")
      setIsLoading(false)
      return
    }

    if (!description.trim()) {
      setError("La descripción es requerida")
      setIsLoading(false)
      return
    }

    if (description.length > 300) {
      setError("La descripción no puede exceder 300 caracteres")
      setIsLoading(false)
      return
    }

    if (!category) {
      setError("Por favor selecciona una categoría")
      setIsLoading(false)
      return
    }

    if (!contactInfo.trim()) {
      setError("La información de contacto es requerida")
      setIsLoading(false)
      return
    }

    // Mock service creation - simulate API call
    setTimeout(() => {
      if (user) {
        const newService: Service = {
          id: Date.now().toString(),
          title: title.trim(),
          description: description.trim(),
          category,
          contactInfo: contactInfo.trim(),
          userId: user.id,
          userEmail: user.email,
          createdAt: new Date().toISOString(),
        }

        // Get existing services from localStorage
        const existingServices = JSON.parse(localStorage.getItem("looksy_services") || "[]")
        const updatedServices = [newService, ...existingServices]
        localStorage.setItem("looksy_services", JSON.stringify(updatedServices))

        setSuccess(true)
        // Reset form
        setTitle("")
        setDescription("")
        setCategory("")
        setContactInfo("")

        // Redirect to homepage after 2 seconds
        setTimeout(() => {
          router.push("/")
        }, 2000)
      }
      setIsLoading(false)
    }, 1000)
  }

  // Show loading while checking authentication
  if (!user) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Verificando autenticación...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation component */}
      <Navigation />

      <div className="flex-1">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al inicio
            </Link>
            <h1 className="text-3xl font-serif font-bold text-primary">Publicar Servicio</h1>
            <p className="text-muted-foreground mt-2">Comparte tu servicio de belleza con clientes potenciales</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Información del Servicio</CardTitle>
              <CardDescription>Completa los siguientes campos para publicar tu servicio</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {success && (
                  <Alert className="border-green-200 bg-green-50 text-green-800">
                    <AlertDescription>¡Servicio publicado exitosamente! Redirigiendo al inicio...</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="title">
                    Título del Servicio <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="title"
                    type="text"
                    placeholder="Ej: Manicura y Pedicura a Domicilio"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={100}
                    required
                  />
                  <p className="text-xs text-muted-foreground">{title.length}/100 caracteres</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    Descripción <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Ej: Servicio completo de uñas en la comodidad de tu hogar. Incluye limado, esmaltado y diseños personalizados."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={300}
                    rows={4}
                    required
                  />
                  <p className="text-xs text-muted-foreground">{description.length}/300 caracteres</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">
                    Categoría <span className="text-destructive">*</span>
                  </Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactInfo">
                    Información de Contacto <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contactInfo"
                    type="text"
                    placeholder="Ej: WhatsApp: +57 300 123 4567"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Incluye tu método de contacto preferido (WhatsApp, teléfono, email, etc.)
                  </p>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading || success}>
                  {isLoading ? "Publicando servicio..." : "Publicar Servicio"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer component */}
      <Footer />
    </div>
  )
}
