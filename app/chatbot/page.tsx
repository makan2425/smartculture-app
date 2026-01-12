"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import {
  Bot,
  MessageSquare,
  Users,
  TrendingUp,
  Search,
  Filter,
  Eye,
  Edit,
  BarChart3,
  Globe,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Star,
} from "lucide-react"

export default function Chatbot() {
  const [searchTerm, setSearchTerm] = useState("")

  const conversations = [
    {
      id: 1,
      agriculteur: "Kouassi Jean-Baptiste",
      question: "Comment traiter les parasites sur mes plants de cacao ?",
      reponse: "Pour traiter les parasites du cacao, je recommande...",
      langue: "Français",
      satisfaction: 5,
      timestamp: "2024-01-16 14:30",
      statut: "Résolue",
      region: "Abidjan",
    },
    {
      id: 2,
      agriculteur: "Traoré Aminata",
      question: "Quand dois-je arroser mon café ?",
      reponse: "L'arrosage du café dépend de plusieurs facteurs...",
      langue: "Baoulé",
      satisfaction: 4,
      timestamp: "2024-01-16 12:15",
      statut: "Résolue",
      region: "Bouaké",
    },
    {
      id: 3,
      agriculteur: "Diabaté Fatou",
      question: "Quel engrais utiliser pour le coton ?",
      reponse: "Pour le coton, l'engrais NPK est recommandé...",
      langue: "Dioula",
      satisfaction: 3,
      timestamp: "2024-01-16 10:45",
      statut: "En cours",
      region: "Korhogo",
    },
  ]

  const questionsFrequentes = [
    {
      question: "Comment traiter les maladies du cacao ?",
      frequence: 45,
      langue: "Français",
      categorie: "Traitement",
    },
    {
      question: "Quand planter le maïs ?",
      frequence: 38,
      langue: "Français",
      categorie: "Plantation",
    },
    {
      question: "Comment améliorer le rendement du café ?",
      frequence: 32,
      langue: "Baoulé",
      categorie: "Rendement",
    },
    {
      question: "Quel engrais pour le coton ?",
      frequence: 28,
      langue: "Dioula",
      categorie: "Fertilisation",
    },
  ]

  const statsLangues = [
    { langue: "Français", pourcentage: 45, conversations: 1250 },
    { langue: "Baoulé", pourcentage: 25, conversations: 695 },
    { langue: "Dioula", pourcentage: 18, conversations: 500 },
    { langue: "Malinké", pourcentage: 12, conversations: 334 },
  ]

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.agriculteur.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.langue.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getLangueBadge = (langue: string) => {
    const colors = {
      Français: "bg-blue-100 text-blue-800",
      Baoulé: "bg-green-100 text-green-800",
      Dioula: "bg-purple-100 text-purple-800",
      Malinké: "bg-orange-100 text-orange-800",
    }
    return colors[langue as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatutBadge = (statut: string) => {
    return statut === "Résolue" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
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
              <h1 className="text-3xl font-bold text-gray-900">Supervision Chatbot IA</h1>
              <p className="text-gray-600 mt-2">Analyse et gestion des conversations avec les agriculteurs</p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <Button variant="outline" size="sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                Statistiques
              </Button>
              <Button size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Gérer réponses
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Conversations totales</p>
                    <p className="text-2xl font-bold text-gray-900">2,779</p>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +15% ce mois
                    </div>
                  </div>
                  <MessageSquare className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Utilisateurs actifs</p>
                    <p className="text-2xl font-bold text-gray-900">1,247</p>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +8% ce mois
                    </div>
                  </div>
                  <Users className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Satisfaction moyenne</p>
                    <p className="text-2xl font-bold text-gray-900">4.2/5</p>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +0.3 ce mois
                    </div>
                  </div>
                  <Star className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Taux de résolution</p>
                    <p className="text-2xl font-bold text-gray-900">87%</p>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +5% ce mois
                    </div>
                  </div>
                  <Bot className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Questions Fréquentes */}
            <Card className="lg:col-span-2">
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Questions les plus fréquentes</h3>
                <div className="space-y-4">
                  {questionsFrequentes.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.question}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge className={getLangueBadge(item.langue)}>{item.langue}</Badge>
                          <Badge variant="outline">{item.categorie}</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600">{item.frequence}</p>
                        <p className="text-xs text-gray-500">fois demandée</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Répartition par Langue */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition par langue</h3>
                <div className="space-y-4">
                  {statsLangues.map((stat, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{stat.langue}</span>
                        <span className="text-sm text-gray-600">{stat.pourcentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${stat.pourcentage}%` }}></div>
                      </div>
                      <p className="text-xs text-gray-500">{stat.conversations} conversations</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Rechercher par agriculteur, question ou langue..."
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

          {/* Conversations List */}
          <div className="grid gap-6">
            {filteredConversations.map((conv) => (
              <Card key={conv.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between space-y-4 lg:space-y-0">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="h-12 w-12 bg-gradient-to-br from-purple-100 to-indigo-200 rounded-full flex items-center justify-center">
                        <Bot className="h-6 w-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <h3 className="text-lg font-semibold text-gray-900">{conv.agriculteur}</h3>
                          <Badge className={getLangueBadge(conv.langue)}>{conv.langue}</Badge>
                          <Badge className={getStatutBadge(conv.statut)}>{conv.statut}</Badge>
                        </div>

                        <div className="space-y-3">
                          <div className="bg-blue-50 p-3 rounded-lg">
                            <p className="text-sm font-medium text-blue-900 mb-1">Question:</p>
                            <p className="text-sm text-blue-800">{conv.question}</p>
                          </div>
                          <div className="bg-green-50 p-3 rounded-lg">
                            <p className="text-sm font-medium text-green-900 mb-1">Réponse:</p>
                            <p className="text-sm text-green-800">{conv.reponse}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {conv.timestamp}
                            </div>
                            <div className="flex items-center">
                              <Globe className="h-4 w-4 mr-1" />
                              {conv.region}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">Satisfaction:</span>
                            <div className="flex">{renderStars(conv.satisfaction)}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Détails
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Modifier
                      </Button>
                      <div className="flex space-x-1">
                        <Button variant="outline" size="sm" className="text-green-600 bg-transparent">
                          <ThumbsUp className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                          <ThumbsDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredConversations.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune conversation trouvée</h3>
                <p className="text-gray-600 mb-4">Aucune conversation ne correspond à votre recherche.</p>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  )
}
