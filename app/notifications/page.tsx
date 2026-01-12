"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import {
  Bell,
  Plus,
  Send,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Users,
  MapPin,
  Calendar,
  AlertTriangle,
  Info,
  CheckCircle,
  Clock,
} from "lucide-react"

export default function Notifications() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showCreateForm, setShowCreateForm] = useState(false)

  const notifications = [
    {
      id: 1,
      titre: "Alerte sécheresse - Korhogo",
      message:
        "Période sèche prolongée détectée dans la région de Korhogo. Irrigation recommandée pour les cultures sensibles.",
      type: "Alerte",
      destinataire: "Tous",
      region: "Korhogo",
      culture: "Toutes",
      statut: "Envoyée",
      dateCreation: "2024-01-16 10:00",
      dateEnvoi: "2024-01-16 10:15",
      destinataires: 234,
      lues: 189,
    },
    {
      id: 2,
      titre: "Prévision de pluie - Yamoussoukro",
      message: "Fortes pluies prévues dans les prochaines 24h dans la région de Yamoussoukro. Protégez vos récoltes.",
      type: "Info",
      destinataire: "Région",
      region: "Yamoussoukro",
      culture: "Toutes",
      statut: "Envoyée",
      dateCreation: "2024-01-16 08:30",
      dateEnvoi: "2024-01-16 08:45",
      destinataires: 198,
      lues: 156,
    },
    {
      id: 3,
      titre: "Formation cacao - Abidjan",
      message: "Session de formation sur les nouvelles techniques de culture du cacao. Inscription ouverte.",
      type: "Recommandation",
      destinataire: "Culture",
      region: "Abidjan",
      culture: "Cacao",
      statut: "Programmée",
      dateCreation: "2024-01-15 16:00",
      dateEnvoi: "2024-01-17 09:00",
      destinataires: 145,
      lues: 0,
    },
    {
      id: 4,
      titre: "Maintenance système",
      message: "Maintenance programmée du système ce soir de 22h à 2h. Services temporairement indisponibles.",
      type: "Urgence",
      destinataire: "Tous",
      region: "Toutes",
      culture: "Toutes",
      statut: "En attente",
      dateCreation: "2024-01-16 14:00",
      dateEnvoi: null,
      destinataires: 1247,
      lues: 0,
    },
  ]

  const filteredNotifications = notifications.filter(
    (notif) =>
      notif.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notif.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notif.region.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getTypeBadge = (type: string) => {
    const colors = {
      Alerte: "bg-red-100 text-red-800",
      Info: "bg-blue-100 text-blue-800",
      Recommandation: "bg-green-100 text-green-800",
      Urgence: "bg-purple-100 text-purple-800",
    }
    return colors[type as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatutBadge = (statut: string) => {
    const colors = {
      "En attente": "bg-yellow-100 text-yellow-800",
      Programmée: "bg-blue-100 text-blue-800",
      Envoyée: "bg-green-100 text-green-800",
      Échouée: "bg-red-100 text-red-800",
    }
    return colors[statut as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Alerte":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "Info":
        return <Info className="h-4 w-4 text-blue-600" />
      case "Recommandation":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Urgence":
        return <Bell className="h-4 w-4 text-purple-600" />
      default:
        return <Bell className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatutIcon = (statut: string) => {
    switch (statut) {
      case "En attente":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "Programmée":
        return <Calendar className="h-4 w-4 text-blue-600" />
      case "Envoyée":
        return <Send className="h-4 w-4 text-green-600" />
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
              <h1 className="text-3xl font-bold text-gray-900">Système de notifications</h1>
              <p className="text-gray-600 mt-2">Gestion des communications avec les agriculteurs</p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtres
              </Button>
              <Button size="sm" onClick={() => setShowCreateForm(!showCreateForm)}>
                <Plus className="h-4 w-4 mr-2" />
                Nouvelle notification
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total envoyées</p>
                    <p className="text-2xl font-bold text-gray-900">2,156</p>
                  </div>
                  <Send className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Taux de lecture</p>
                    <p className="text-2xl font-bold text-green-600">78%</p>
                  </div>
                  <Eye className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">En attente</p>
                    <p className="text-2xl font-bold text-yellow-600">12</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Alertes critiques</p>
                    <p className="text-2xl font-bold text-red-600">3</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Create Notification Form */}
          {showCreateForm && (
            <Card className="mb-8">
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Créer une nouvelle notification</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Titre</label>
                      <Input placeholder="Titre de la notification" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner le type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="alerte">Alerte</SelectItem>
                          <SelectItem value="info">Information</SelectItem>
                          <SelectItem value="recommandation">Recommandation</SelectItem>
                          <SelectItem value="urgence">Urgence</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Destinataires</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner les destinataires" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tous">Tous les agriculteurs</SelectItem>
                          <SelectItem value="region">Par région</SelectItem>
                          <SelectItem value="culture">Par culture</SelectItem>
                          <SelectItem value="techniciens">Techniciens seulement</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Région (optionnel)</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner une région" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="abidjan">Abidjan</SelectItem>
                          <SelectItem value="bouake">Bouaké</SelectItem>
                          <SelectItem value="korhogo">Korhogo</SelectItem>
                          <SelectItem value="yamoussoukro">Yamoussoukro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Culture (optionnel)</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner une culture" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cacao">Cacao</SelectItem>
                          <SelectItem value="cafe">Café</SelectItem>
                          <SelectItem value="coton">Coton</SelectItem>
                          <SelectItem value="mais">Maïs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Programmation</label>
                      <Input type="datetime-local" />
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <Textarea placeholder="Contenu de la notification..." rows={4} />
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                    Annuler
                  </Button>
                  <Button>
                    <Send className="h-4 w-4 mr-2" />
                    Envoyer maintenant
                  </Button>
                  <Button variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Programmer
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Rechercher par titre, message ou région..."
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

          {/* Notifications List */}
          <div className="grid gap-6">
            {filteredNotifications.map((notif) => (
              <Card key={notif.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between space-y-4 lg:space-y-0">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="h-12 w-12 bg-gradient-to-br from-orange-100 to-yellow-200 rounded-full flex items-center justify-center">
                        {getTypeIcon(notif.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <h3 className="text-lg font-semibold text-gray-900">{notif.titre}</h3>
                          <Badge className={getTypeBadge(notif.type)}>{notif.type}</Badge>
                          <div className="flex items-center">
                            {getStatutIcon(notif.statut)}
                            <Badge className={`ml-1 ${getStatutBadge(notif.statut)}`}>{notif.statut}</Badge>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-4">{notif.message}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                          <div className="space-y-2">
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-2" />
                              <span className="font-medium">Destinataires:</span>
                              <span className="ml-1">{notif.destinataire}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-2" />
                              <span className="font-medium">Région:</span>
                              <span className="ml-1">{notif.region}</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div>
                              <span className="font-medium">Culture:</span>
                              <span className="ml-1">{notif.culture}</span>
                            </div>
                            <div>
                              <span className="font-medium">Envoyée à:</span>
                              <span className="ml-1 font-semibold text-blue-600">{notif.destinataires} personnes</span>
                            </div>
                          </div>
                        </div>

                        {notif.statut === "Envoyée" && (
                          <div className="bg-green-50 p-3 rounded-lg mb-4">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-green-700">
                                <span className="font-medium">{notif.lues}</span> lectures sur{" "}
                                <span className="font-medium">{notif.destinataires}</span> envois
                              </span>
                              <span className="text-green-600 font-semibold">
                                {Math.round((notif.lues / notif.destinataires) * 100)}% de taux de lecture
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center text-xs text-gray-500 space-x-4">
                          <span>Créée le {notif.dateCreation}</span>
                          {notif.dateEnvoi && (
                            <>
                              <span>•</span>
                              <span>Envoyée le {notif.dateEnvoi}</span>
                            </>
                          )}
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
                      {notif.statut === "En attente" && (
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Send className="h-4 w-4 mr-2" />
                          Envoyer
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredNotifications.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune notification trouvée</h3>
                <p className="text-gray-600 mb-4">Aucune notification ne correspond à votre recherche.</p>
                <Button onClick={() => setShowCreateForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Créer une notification
                </Button>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  )
}
