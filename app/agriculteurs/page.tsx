"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, MapPin, Phone, User, Filter, Download, Eye } from "lucide-react"
import Link from "next/link"

export default function Agriculteurs() {
  const [searchTerm, setSearchTerm] = useState("")

  const agriculteurs = [
    {
      id: 1,
      nom: "Kouassi Jean-Baptiste",
      telephone: "+225 07 12 34 56 78",
      region: "Abidjan",
      culture: "Cacao",
      parcelles: 3,
      statut: "Actif",
      dernierContact: "2024-01-15",
    },
    {
      id: 2,
      nom: "Aminata Traoré",
      telephone: "+225 05 98 76 54 32",
      region: "Bouaké",
      culture: "Café",
      parcelles: 2,
      statut: "Actif",
      dernierContact: "2024-01-14",
    },
    {
      id: 3,
      nom: "Yao Emmanuel",
      telephone: "+225 01 23 45 67 89",
      region: "Yamoussoukro",
      culture: "Maïs",
      parcelles: 1,
      statut: "Inactif",
      dernierContact: "2024-01-10",
    },
    {
      id: 4,
      nom: "Fatou Diabaté",
      telephone: "+225 07 87 65 43 21",
      region: "Korhogo",
      culture: "Coton",
      parcelles: 4,
      statut: "Actif",
      dernierContact: "2024-01-16",
    },
  ]

  const filteredAgriculteurs = agriculteurs.filter(
    (agriculteur) =>
      agriculteur.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agriculteur.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agriculteur.culture.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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
              <Link href="/agriculteurs" className="text-green-600 font-medium">
                Agriculteurs
              </Link>
              <Link href="/parcelles" className="text-gray-600 hover:text-gray-900">
                Parcelles
              </Link>
              <Link href="/capteurs" className="text-gray-600 hover:text-gray-900">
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
            <h1 className="text-3xl font-bold text-gray-900">Gestion des agriculteurs</h1>
            <p className="text-gray-600 mt-2">{filteredAgriculteurs.length} agriculteurs enregistrés</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exporter
            </Button>
            <Button asChild>
              <Link href="/agriculteurs/nouveau">
                <Plus className="h-4 w-4 mr-2" />
                Nouvel agriculteur
              </Link>
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Rechercher par nom, région ou culture..."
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

        {/* Agriculteurs List */}
        <div className="grid gap-6">
          {filteredAgriculteurs.map((agriculteur) => (
            <Card key={agriculteur.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{agriculteur.nom}</h3>
                      <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-1" />
                          {agriculteur.telephone}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {agriculteur.region}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <Badge variant="secondary">{agriculteur.culture}</Badge>
                        <Badge variant="outline">
                          {agriculteur.parcelles} parcelle{agriculteur.parcelles > 1 ? "s" : ""}
                        </Badge>
                        <Badge
                          className={
                            agriculteur.statut === "Actif" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                          }
                        >
                          {agriculteur.statut}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 mt-4 md:mt-0">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/agriculteurs/${agriculteur.id}`}>
                        <Eye className="h-4 w-4 mr-2" />
                        Voir détails
                      </Link>
                    </Button>
                    <Button size="sm" asChild>
                      <Link href={`/agriculteurs/${agriculteur.id}/edit`}>Modifier</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAgriculteurs.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun agriculteur trouvé</h3>
              <p className="text-gray-600 mb-4">Aucun agriculteur ne correspond à votre recherche.</p>
              <Button asChild>
                <Link href="/agriculteurs/nouveau">
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter un agriculteur
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
