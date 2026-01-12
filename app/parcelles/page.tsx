"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import {
  Search,
  Plus,
  MapPin,
  User,
  Leaf,
  Calendar,
  Ruler,
  Eye,
  Edit,
  Trash2,
  Filter,
  Download,
  Map,
  Activity,
} from "lucide-react"
import Link from "next/link"

export default function Parcelles() {
  const [searchTerm, setSearchTerm] = useState("")

  const parcelles = [
    {
      id: 1,
      nom: "Parcelle Cacao Nord",
      agriculteur: "Kouassi Jean-Baptiste",
      culture: "Cacao",
      superficie: 2.5,
      typeSol: "Humifère",
      coordonnees: "5.3364, -4.0267",
      datePlantation: "2023-03-15",
      stadeCulture: "Croissance",
      region: "Abidjan",
      statut: "Active",
      derniereVisite: "2024-01-15",
      rendementEstime: "1.2 tonnes/ha",
    },
    {
      id: 2,
      nom: "Parcelle Café Principal",
      agriculteur: "Traoré Aminata",
      culture: "Café",
      superficie: 2.2,
      typeSol: "Latéritique",
      coordonnees: "7.6944, -5.0300",
      datePlantation: "2023-02-20",
      stadeCulture: "Floraison",
      region: "Bouaké",
      statut: "Active",
      derniereVisite: "2024-01-14",
      rendementEstime: "0.8 tonnes/ha",
    },
    {
      id: 3,
      nom: "Parcelle Coton A",
      agriculteur: "Diabaté Fatou",
      culture: "Coton",
      superficie: 4.0,
      typeSol: "Sableux",
      coordonnees: "9.4581, -5.6306",
      datePlantation: "2023-05-15",
      stadeCulture: "Floraison",
      region: "Korhogo",
      statut: "Active",
      derniereVisite: "2024-01-12",
      rendementEstime: "2.1 tonnes/ha",
    },
    {
      id: 4,
      nom: "Parcelle Maïs",
      agriculteur: "Yao Emmanuel",
      culture: "Maïs",
      superficie: 2.1,
      typeSol: "Argileux",
      coordonnees: "6.8167, -5.2833",
      datePlantation: "2023-06-01",
      stadeCulture: "Croissance",
      region: "Yamoussoukro",
      statut: "En repos",
      derniereVisite: "2024-01-10",
      rendementEstime: "3.5 tonnes/ha",
    },
  ]

  const filteredParcelles = parcelles.filter(
    (parcelle) =>
      parcelle.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      parcelle.agriculteur.toLowerCase().includes(searchTerm.toLowerCase()) ||
      parcelle.culture.toLowerCase().includes(searchTerm.toLowerCase()) ||
      parcelle.region.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getCultureBadge = (culture: string) => {
    const colors = {
      Cacao: "bg-amber-100 text-amber-800",
      Café: "bg-orange-100 text-orange-800",
      Coton: "bg-blue-100 text-blue-800",
      Maïs: "bg-yellow-100 text-yellow-800",
      Riz: "bg-green-100 text-green-800",
    }
    return colors[culture as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStadeBadge = (stade: string) => {
    const colors = {
      Préparation: "bg-purple-100 text-purple-800",
      Semis: "bg-indigo-100 text-indigo-800",
      Croissance: "bg-green-100 text-green-800",
      Floraison: "bg-pink-100 text-pink-800",
      Fructification: "bg-orange-100 text-orange-800",
      Récolte: "bg-red-100 text-red-800",
    }
    return colors[stade as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatutBadge = (statut: string) => {
    const colors = {
      Active: "bg-green-100 text-green-800",
      "En repos": "bg-yellow-100 text-yellow-800",
      Inactive: "bg-gray-100 text-gray-800",
    }
    return colors[statut as keyof typeof colors] || "bg-gray-100 text-gray-800"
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
              <h1 className="text-3xl font-bold text-gray-900">Gestion des parcelles</h1>
              <p className="text-gray-600 mt-2">{filteredParcelles.length} parcelles enregistrées</p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <Button variant="outline" size="sm">
                <Map className="h-4 w-4 mr-2" />
                Vue carte
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exporter
              </Button>
              <Button size="sm" asChild>
                <Link href="/parcelles/nouvelle">
                  <Plus className="h-4 w-4 mr-2" />
                  Nouvelle parcelle
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total parcelles</p>
                    <p className="text-2xl font-bold text-gray-900">856</p>
                  </div>
                  <MapPin className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Superficie totale</p>
                    <p className="text-2xl font-bold text-blue-600">2,847 ha</p>
                  </div>
                  <Ruler className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Parcelles actives</p>
                    <p className="text-2xl font-bold text-emerald-600">789</p>
                  </div>
                  <Activity className="h-8 w-8 text-emerald-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Rendement moyen</p>
                    <p className="text-2xl font-bold text-orange-600">1.8 t/ha</p>
                  </div>
                  <Leaf className="h-8 w-8 text-orange-600" />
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
                      placeholder="Rechercher par nom, agriculteur, culture ou région..."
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

          {/* Parcelles List */}
          <div className="grid gap-6">
            {filteredParcelles.map((parcelle) => (
              <Card key={parcelle.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between space-y-4 lg:space-y-0">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="h-12 w-12 bg-gradient-to-br from-green-100 to-emerald-200 rounded-full flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <h3 className="text-lg font-semibold text-gray-900">{parcelle.nom}</h3>
                          <Badge className={getCultureBadge(parcelle.culture)}>{parcelle.culture}</Badge>
                          <Badge className={getStadeBadge(parcelle.stadeCulture)}>{parcelle.stadeCulture}</Badge>
                          <Badge className={getStatutBadge(parcelle.statut)}>{parcelle.statut}</Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="space-y-2">
                            <div className="flex items-center">
                              <User className="h-4 w-4 mr-2" />
                              <span className="font-medium">Agriculteur:</span>
                              <span className="ml-1">{parcelle.agriculteur}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-2" />
                              <span className="font-medium">Région:</span>
                              <span className="ml-1">{parcelle.region}</span>
                            </div>
                            <div className="flex items-center">
                              <Ruler className="h-4 w-4 mr-2" />
                              <span className="font-medium">Superficie:</span>
                              <span className="ml-1">{parcelle.superficie} ha</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div>
                              <span className="font-medium">Type de sol:</span>
                              <span className="ml-1">{parcelle.typeSol}</span>
                            </div>
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-2" />
                              <span className="font-medium">Plantation:</span>
                              <span className="ml-1">{parcelle.datePlantation}</span>
                            </div>
                            <div>
                              <span className="font-medium">Rendement estimé:</span>
                              <span className="ml-1 text-green-600 font-semibold">{parcelle.rendementEstime}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center text-xs text-gray-500">
                            <span>Coordonnées: {parcelle.coordonnees}</span>
                            <span className="mx-2">•</span>
                            <span>Dernière visite: {parcelle.derniereVisite}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Voir détails
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Modifier
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredParcelles.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune parcelle trouvée</h3>
                <p className="text-gray-600 mb-4">Aucune parcelle ne correspond à votre recherche.</p>
                <Button asChild>
                  <Link href="/parcelles/nouvelle">
                    <Plus className="h-4 w-4 mr-2" />
                    Ajouter une parcelle
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  )
}
