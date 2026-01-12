"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import {
  Search,
  Plus,
  Droplets,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Thermometer,
  Gauge,
  Calendar,
  Filter,
  Send,
  Eye,
  MapPin,
  User,
} from "lucide-react"

export default function Irrigation() {
  const [searchTerm, setSearchTerm] = useState("")

  const recommandations = [
    {
      id: 1,
      parcelle: "Parcelle Cacao Nord",
      agriculteur: "Kouassi Jean-Baptiste",
      culture: "Cacao",
      region: "Abidjan",
      typeRecommandation: "Irrigation immédiate",
      quantiteEau: 25.0,
      dureeMinutes: 45,
      priorite: "Haute",
      raison: "Niveau d'humidité du sol en dessous du seuil critique (35%)",
      statut: "En attente",
      dateRecommandation: "2024-01-16 14:30",
      humiditeActuelle: 35,
      seuilMin: 40,
      temperature: 28,
    },
    {
      id: 2,
      parcelle: "Parcelle Café Principal",
      agriculteur: "Traoré Aminata",
      culture: "Café",
      region: "Bouaké",
      typeRecommandation: "Irrigation programmée",
      quantiteEau: 20.0,
      dureeMinutes: 30,
      priorite: "Moyenne",
      raison: "Prévision de temps sec pour les 3 prochains jours",
      statut: "Envoyée",
      dateRecommandation: "2024-01-16 12:15",
      humiditeActuelle: 55,
      seuilMin: 45,
      temperature: 31,
    },
    {
      id: 3,
      parcelle: "Parcelle Coton A",
      agriculteur: "Diabaté Fatou",
      culture: "Coton",
      region: "Korhogo",
      typeRecommandation: "Arrêt irrigation",
      quantiteEau: 0.0,
      dureeMinutes: 0,
      priorite: "Basse",
      raison: "Prévision de pluie dans les prochaines 24h",
      statut: "Appliquée",
      dateRecommandation: "2024-01-16 10:00",
      humiditeActuelle: 70,
      seuilMin: 50,
      temperature: 33,
    },
    {
      id: 4,
      parcelle: "Parcelle Maïs",
      agriculteur: "Yao Emmanuel",
      culture: "Maïs",
      region: "Yamoussoukro",
      typeRecommandation: "Irrigation immédiate",
      quantiteEau: 30.0,
      dureeMinutes: 60,
      priorite: "Critique",
      raison: "Humidité critique et température élevée détectées",
      statut: "En attente",
      dateRecommandation: "2024-01-16 13:45",
      humiditeActuelle: 25,
      seuilMin: 40,
      temperature: 35,
    },
  ]

  const filteredRecommandations = recommandations.filter(
    (rec) =>
      rec.parcelle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.agriculteur.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.culture.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.region.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getTypeBadge = (type: string) => {
    const colors = {
      "Irrigation immédiate": "bg-red-100 text-red-800",
      "Irrigation programmée": "bg-blue-100 text-blue-800",
      "Arrêt irrigation": "bg-gray-100 text-gray-800",
    }
    return colors[type as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getPrioriteBadge = (priorite: string) => {
    const colors = {
      Critique: "bg-red-500 text-white",
      Haute: "bg-orange-100 text-orange-800",
      Moyenne: "bg-yellow-100 text-yellow-800",
      Basse: "bg-green-100 text-green-800",
    }
    return colors[priorite as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatutBadge = (statut: string) => {
    const colors = {
      "En attente": "bg-yellow-100 text-yellow-800",
      Envoyée: "bg-blue-100 text-blue-800",
      Appliquée: "bg-green-100 text-green-800",
      Ignorée: "bg-gray-100 text-gray-800",
    }
    return colors[statut as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatutIcon = (statut: string) => {
    switch (statut) {
      case "En attente":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "Envoyée":
        return <Send className="h-4 w-4 text-blue-600" />
      case "Appliquée":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Ignorée":
        return <XCircle className="h-4 w-4 text-gray-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Recommandations d'irrigation</h1>
              <p className="text-gray-600 mt-2">Gestion intelligente de l'arrosage des parcelles</p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Planifier
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Nouvelle recommandation
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Recommandations actives</p>
                    <p className="text-2xl font-bold text-blue-600">24</p>
                  </div>
                  <Droplets className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Critiques</p>
                    <p className="text-2xl font-bold text-red-600">3</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Appliquées aujourd'hui</p>
                    <p className="text-2xl font-bold text-green-600">18</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Eau économisée</p>
                    <p className="text-2xl font-bold text-cyan-600">1,250L</p>
                  </div>
                  <Gauge className="h-8 w-8 text-cyan-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Rechercher par parcelle, agriculteur ou culture..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtres
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recommandations List */}
          <div className="grid gap-6">
            {filteredRecommandations.map((rec) => (
              <Card key={rec.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between space-y-4 lg:space-y-0">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="h-12 w-12 bg-gradient-to-br from-cyan-100 to-blue-200 rounded-full flex items-center justify-center">
                        <Droplets className="h-6 w-6 text-cyan-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <h3 className="text-lg font-semibold text-gray-900">{rec.parcelle}</h3>
                          <Badge className={getTypeBadge(rec.typeRecommandation)}>{rec.typeRecommandation}</Badge>
                          <Badge className={getPrioriteBadge(rec.priorite)}>{rec.priorite}</Badge>
                          <div className="flex items-center">
                            {getStatutIcon(rec.statut)}
                            <Badge className={`ml-1 ${getStatutBadge(rec.statut)}`}>{rec.statut}</Badge>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <User className="h-4 w-4 mr-2" />
                              <span className="font-medium">Agriculteur:</span>
                              <span className="ml-1">{rec.agriculteur}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-2" />
                              <span className="font-medium">Région:</span>
                              <span className="ml-1">{rec.region}</span>
                            </div>
                            <div>
                              <span className="font-medium">Culture:</span>
                              <span className="ml-1">{rec.culture}</span>
                            </div>
                          </div>
                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Droplets className="h-4 w-4 mr-2" />
                              <span className="font-medium">Quantité:</span>
                              <span className="ml-1 font-semibold text-blue-600">{rec.quantiteEau}L</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-2" />
                              <span className="font-medium">Durée:</span>
                              <span className="ml-1">{rec.dureeMinutes} min</span>
                            </div>
                            <div className="flex items-center">
                              <Thermometer className="h-4 w-4 mr-2" />
                              <span className="font-medium">Température:</span>
                              <span className="ml-1">{rec.temperature}°C</span>
                            </div>
                          </div>
                        </div>

                        {/* Humidity Progress */}
                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium text-gray-700">Humidité du sol</span>
                            <span className="text-gray-600">
                              {rec.humiditeActuelle}% / {rec.seuilMin}% (seuil min)
                            </span>
                          </div>
                          <Progress
                            value={(rec.humiditeActuelle / 100) * 100}
                            className={`h-2 ${rec.humiditeActuelle < rec.seuilMin ? "bg-red-100" : "bg-green-100"}`}
                          />
                        </div>

                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-700">
                            <span className="font-medium">Raison:</span> {rec.raison}
                          </p>
                        </div>

                        <div className="mt-3 text-xs text-gray-500">
                          <span>Recommandation créée le {rec.dateRecommandation}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Détails
                      </Button>
                      {rec.statut === "En attente" && (
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Send className="h-4 w-4 mr-2" />
                          Envoyer
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredRecommandations.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Droplets className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune recommandation trouvée</h3>
                <p className="text-gray-600 mb-4">Aucune recommandation ne correspond à votre recherche.</p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Créer une recommandation
                </Button>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  )
}
