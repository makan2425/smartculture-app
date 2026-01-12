"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, BookOpen, Volume2, Edit, Trash2, Eye, Filter } from "lucide-react"
import Link from "next/link"

export default function Conseils() {
  const [searchTerm, setSearchTerm] = useState("")

  const conseils = [
    {
      id: 1,
      titre: "Préparation du sol pour le cacao",
      culture: "Cacao",
      stade: "Préparation",
      langue: "Français",
      type: "Texte",
      contenu: "Pour préparer le sol avant la plantation de cacao, il faut d'abord défricher la parcelle...",
      dateCreation: "2024-01-10",
      auteur: "Dr. Kouassi",
      vues: 245,
    },
    {
      id: 2,
      titre: "Traitement contre les parasites du café",
      culture: "Café",
      stade: "Croissance",
      langue: "Baoulé",
      type: "Audio",
      contenu: "Instructions audio en baoulé pour traiter les parasites du café",
      dateCreation: "2024-01-12",
      auteur: "Aminata Traoré",
      vues: 189,
    },
    {
      id: 3,
      titre: "Irrigation optimale pour le maïs",
      culture: "Maïs",
      stade: "Croissance",
      langue: "Français",
      type: "Texte",
      contenu: "Le maïs nécessite un arrosage régulier, surtout pendant la période de croissance...",
      dateCreation: "2024-01-14",
      auteur: "Jean-Baptiste Yao",
      vues: 156,
    },
    {
      id: 4,
      titre: "Récolte du coton - Bonnes pratiques",
      culture: "Coton",
      stade: "Récolte",
      langue: "Dioula",
      type: "Audio",
      contenu: "Guide audio en dioula pour une récolte optimale du coton",
      dateCreation: "2024-01-15",
      auteur: "Fatou Diabaté",
      vues: 203,
    },
  ]

  const filteredConseils = conseils.filter(
    (conseil) =>
      conseil.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conseil.culture.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conseil.stade.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conseil.langue.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getCultureBadge = (culture: string) => {
    const colors = {
      Cacao: "bg-amber-100 text-amber-800",
      Café: "bg-brown-100 text-brown-800",
      Maïs: "bg-yellow-100 text-yellow-800",
      Coton: "bg-blue-100 text-blue-800",
    }
    return colors[culture as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStadeBadge = (stade: string) => {
    const colors = {
      Préparation: "bg-purple-100 text-purple-800",
      Croissance: "bg-green-100 text-green-800",
      Récolte: "bg-orange-100 text-orange-800",
    }
    return colors[stade as keyof typeof colors] || "bg-gray-100 text-gray-800"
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
              <Link href="/conseils" className="text-green-600 font-medium">
                Conseils
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Base de conseils agronomiques</h1>
            <p className="text-gray-600 mt-2">{filteredConseils.length} conseils disponibles</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtres
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nouveau conseil
            </Button>
          </div>
        </div>

        {/* Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Rechercher par titre, culture, stade ou langue..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="tous" className="space-y-6">
          <TabsList>
            <TabsTrigger value="tous">Tous les conseils</TabsTrigger>
            <TabsTrigger value="texte">Conseils texte</TabsTrigger>
            <TabsTrigger value="audio">Conseils audio</TabsTrigger>
            <TabsTrigger value="populaires">Plus populaires</TabsTrigger>
          </TabsList>

          <TabsContent value="tous" className="space-y-6">
            {/* Conseils List */}
            <div className="grid gap-6">
              {filteredConseils.map((conseil) => (
                <Card key={conseil.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                          {conseil.type === "Audio" ? (
                            <Volume2 className="h-6 w-6 text-green-600" />
                          ) : (
                            <BookOpen className="h-6 w-6 text-green-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{conseil.titre}</h3>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-3">
                            <Badge className={getCultureBadge(conseil.culture)}>{conseil.culture}</Badge>
                            <Badge className={getStadeBadge(conseil.stade)}>{conseil.stade}</Badge>
                            <Badge variant="outline">{conseil.langue}</Badge>
                            <Badge variant="secondary">{conseil.type}</Badge>
                          </div>

                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{conseil.contenu}</p>

                          <div className="flex items-center text-xs text-gray-500 space-x-4">
                            <span>Par {conseil.auteur}</span>
                            <span>•</span>
                            <span>{conseil.dateCreation}</span>
                            <span>•</span>
                            <div className="flex items-center">
                              <Eye className="h-3 w-3 mr-1" />
                              {conseil.vues} vues
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 mt-4 lg:mt-0 lg:ml-4">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Voir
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
          </TabsContent>

          <TabsContent value="texte">
            <div className="grid gap-6">
              {filteredConseils
                .filter((c) => c.type === "Texte")
                .map((conseil) => (
                  <Card key={conseil.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start space-x-4">
                        <BookOpen className="h-8 w-8 text-green-600 mt-1" />
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{conseil.titre}</h3>
                          <p className="text-gray-600 text-sm mb-3">{conseil.contenu}</p>
                          <div className="flex flex-wrap gap-2">
                            <Badge className={getCultureBadge(conseil.culture)}>{conseil.culture}</Badge>
                            <Badge className={getStadeBadge(conseil.stade)}>{conseil.stade}</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="audio">
            <div className="grid gap-6">
              {filteredConseils
                .filter((c) => c.type === "Audio")
                .map((conseil) => (
                  <Card key={conseil.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start space-x-4">
                        <Volume2 className="h-8 w-8 text-green-600 mt-1" />
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{conseil.titre}</h3>
                          <p className="text-gray-600 text-sm mb-3">{conseil.contenu}</p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            <Badge className={getCultureBadge(conseil.culture)}>{conseil.culture}</Badge>
                            <Badge variant="outline">{conseil.langue}</Badge>
                          </div>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <Volume2 className="h-4 w-4 mr-2" />
                            Écouter
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="populaires">
            <div className="grid gap-6">
              {filteredConseils
                .sort((a, b) => b.vues - a.vues)
                .slice(0, 5)
                .map((conseil) => (
                  <Card key={conseil.id} className="hover:shadow-md transition-shadow border-l-4 border-l-green-500">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                            {conseil.type === "Audio" ? (
                              <Volume2 className="h-6 w-6 text-green-600" />
                            ) : (
                              <BookOpen className="h-6 w-6 text-green-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{conseil.titre}</h3>
                            <p className="text-gray-600 text-sm mb-3">{conseil.contenu}</p>
                            <div className="flex flex-wrap gap-2">
                              <Badge className={getCultureBadge(conseil.culture)}>{conseil.culture}</Badge>
                              <Badge className={getStadeBadge(conseil.stade)}>{conseil.stade}</Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1 text-gray-500" />
                          <span className="text-sm font-semibold text-gray-900">{conseil.vues}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>

        {filteredConseils.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun conseil trouvé</h3>
              <p className="text-gray-600 mb-4">Aucun conseil ne correspond à votre recherche.</p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Créer un nouveau conseil
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
