"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Plus,
  Thermometer,
  Droplets,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Settings,
  MapPin,
} from "lucide-react"
import Link from "next/link"

export default function Capteurs() {
  const [searchTerm, setSearchTerm] = useState("")

  const capteurs = [
    {
      id: "SENS001",
      nom: "Capteur Humidité #1",
      type: "Humidité du sol",
      parcelle: "Parcelle Kouassi - Cacao",
      region: "Abidjan",
      statut: "Actif",
      derniereMesure: "2024-01-16 14:30",
      valeur: "65%",
      batterie: 85,
      icon: Droplets,
      color: "text-blue-600",
    },
    {
      id: "SENS002",
      nom: "Capteur Température #1",
      type: "Température",
      parcelle: "Parcelle Aminata - Café",
      region: "Bouaké",
      statut: "Actif",
      derniereMesure: "2024-01-16 14:25",
      valeur: "28°C",
      batterie: 92,
      icon: Thermometer,
      color: "text-red-600",
    },
    {
      id: "SENS003",
      nom: "Capteur pH #1",
      type: "pH du sol",
      parcelle: "Parcelle Yao - Maïs",
      region: "Yamoussoukro",
      statut: "Hors ligne",
      derniereMesure: "2024-01-15 09:15",
      valeur: "6.2",
      batterie: 23,
      icon: Activity,
      color: "text-green-600",
    },
    {
      id: "SENS004",
      nom: "Capteur EC #1",
      type: "Conductivité électrique",
      parcelle: "Parcelle Fatou - Coton",
      region: "Korhogo",
      statut: "Alerte",
      derniereMesure: "2024-01-16 13:45",
      valeur: "1.8 mS/cm",
      batterie: 67,
      icon: Activity,
      color: "text-purple-600",
    },
  ]

  const filteredCapteurs = capteurs.filter(
    (capteur) =>
      capteur.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      capteur.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      capteur.parcelle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      capteur.region.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatutBadge = (statut: string) => {
    switch (statut) {
      case "Actif":
        return <Badge className="bg-green-100 text-green-800">Actif</Badge>
      case "Hors ligne":
        return <Badge variant="destructive">Hors ligne</Badge>
      case "Alerte":
        return <Badge className="bg-yellow-100 text-yellow-800">Alerte</Badge>
      default:
        return <Badge variant="secondary">{statut}</Badge>
    }
  }

  const getStatutIcon = (statut: string) => {
    switch (statut) {
      case "Actif":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Hors ligne":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "Alerte":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getBatterieColor = (niveau: number) => {
    if (niveau > 50) return "bg-green-500"
    if (niveau > 20) return "bg-yellow-500"
    return "bg-red-500"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <span className="text-xl font-bold">SmartCulture</span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Tableau de bord
              </Link>
              <Link href="/agriculteurs" className="text-gray-600 hover:text-gray-900">
                Agriculteurs
              </Link>
              <Link href="/parcelles" className="text-gray-600 hover:text-gray-900">
                Parcelles
              </Link>
              <Link href="/capteurs" className="text-green-600 font-medium">
                Capteurs
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestion des capteurs IoT</h1>
            <p className="text-gray-600 mt-2">{filteredCapteurs.length} capteurs surveillés</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Configuration
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nouveau capteur
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total capteurs</p>
                  <p className="text-2xl font-bold">324</p>
                </div>
                <Activity className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Actifs</p>
                  <p className="text-2xl font-bold text-green-600">298</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Hors ligne</p>
                  <p className="text-2xl font-bold text-red-600">26</p>
                </div>
                <XCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">En alerte</p>
                  <p className="text-2xl font-bold text-yellow-600">12</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Rechercher par nom, type, parcelle ou région..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Capteurs List */}
        <div className="grid gap-6">
          {filteredCapteurs.map((capteur) => {
            const Icon = capteur.icon
            return (
              <Card key={capteur.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center`}>
                        <Icon className={`h-6 w-6 ${capteur.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{capteur.nom}</h3>
                          {getStatutIcon(capteur.statut)}
                          {getStatutBadge(capteur.statut)}
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>
                            <span className="font-medium">ID:</span> {capteur.id}
                          </p>
                          <p>
                            <span className="font-medium">Type:</span> {capteur.type}
                          </p>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {capteur.parcelle} - {capteur.region}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 lg:mt-0 lg:text-right">
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-gray-600">Dernière mesure</p>
                          <p className="font-semibold text-lg">{capteur.valeur}</p>
                          <p className="text-xs text-gray-500">{capteur.derniereMesure}</p>
                        </div>

                        <div className="flex items-center justify-end space-x-2">
                          <span className="text-xs text-gray-600">Batterie:</span>
                          <div className="w-16 h-2 bg-gray-200 rounded-full">
                            <div
                              className={`h-2 rounded-full ${getBatterieColor(capteur.batterie)}`}
                              style={{ width: `${capteur.batterie}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600">{capteur.batterie}%</span>
                        </div>
                      </div>

                      <div className="flex space-x-2 mt-4">
                        <Button variant="outline" size="sm">
                          Voir données
                        </Button>
                        <Button size="sm">Configurer</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredCapteurs.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun capteur trouvé</h3>
              <p className="text-gray-600 mb-4">Aucun capteur ne correspond à votre recherche.</p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Ajouter un capteur
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
