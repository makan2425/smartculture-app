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
  User,
  Shield,
  Edit,
  Trash2,
  Eye,
  Filter,
  Download,
  UserCheck,
  UserX,
  Mail,
  Phone,
} from "lucide-react"
import Link from "next/link"

export default function Utilisateurs() {
  const [searchTerm, setSearchTerm] = useState("")

  const utilisateurs = [
    {
      id: 1,
      nom: "Kouassi",
      prenom: "Jean-Baptiste",
      email: "jb.kouassi@smartculture.ci",
      telephone: "+225 07 12 34 56 78",
      role: "Technicien",
      statut: "Actif",
      dernierConnexion: "2024-01-16 14:30",
      region: "Abidjan",
      dateCreation: "2023-06-15",
    },
    {
      id: 2,
      nom: "Traoré",
      prenom: "Aminata",
      email: "a.traore@ong-agri.ci",
      telephone: "+225 05 98 76 54 32",
      role: "ONG",
      statut: "Actif",
      dernierConnexion: "2024-01-16 12:15",
      region: "Bouaké",
      dateCreation: "2023-08-20",
    },
    {
      id: 3,
      nom: "Diabaté",
      prenom: "Fatou",
      email: "f.diabate@coop-coton.ci",
      telephone: "+225 07 87 65 43 21",
      role: "Coopérative",
      statut: "Actif",
      dernierConnexion: "2024-01-15 16:45",
      region: "Korhogo",
      dateCreation: "2023-09-10",
    },
    {
      id: 4,
      nom: "Yao",
      prenom: "Emmanuel",
      email: "e.yao@smartculture.ci",
      telephone: "+225 01 23 45 67 89",
      role: "Admin",
      statut: "Inactif",
      dernierConnexion: "2024-01-10 10:20",
      region: "Yamoussoukro",
      dateCreation: "2023-05-01",
    },
  ]

  const filteredUtilisateurs = utilisateurs.filter(
    (user) =>
      user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getRoleBadge = (role: string) => {
    const colors = {
      Admin: "bg-red-100 text-red-800",
      Technicien: "bg-blue-100 text-blue-800",
      ONG: "bg-green-100 text-green-800",
      Coopérative: "bg-purple-100 text-purple-800",
    }
    return colors[role as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatutBadge = (statut: string) => {
    return statut === "Actif" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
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
              <h1 className="text-3xl font-bold text-gray-900">Gestion des utilisateurs</h1>
              <p className="text-gray-600 mt-2">{filteredUtilisateurs.length} utilisateurs enregistrés</p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exporter
              </Button>
              <Button size="sm" asChild>
                <Link href="/utilisateurs/nouveau">
                  <Plus className="h-4 w-4 mr-2" />
                  Nouvel utilisateur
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
                    <p className="text-sm font-medium text-gray-600">Total utilisateurs</p>
                    <p className="text-2xl font-bold text-gray-900">24</p>
                  </div>
                  <User className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Utilisateurs actifs</p>
                    <p className="text-2xl font-bold text-green-600">21</p>
                  </div>
                  <UserCheck className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Inactifs</p>
                    <p className="text-2xl font-bold text-red-600">3</p>
                  </div>
                  <UserX className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Administrateurs</p>
                    <p className="text-2xl font-bold text-purple-600">4</p>
                  </div>
                  <Shield className="h-8 w-8 text-purple-600" />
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
                      placeholder="Rechercher par nom, email ou rôle..."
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

          {/* Users List */}
          <div className="grid gap-6">
            {filteredUtilisateurs.map((user) => (
              <Card key={user.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                    <div className="flex items-start space-x-4">
                      <div className="h-12 w-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {user.prenom} {user.nom}
                          </h3>
                          <Badge className={getRoleBadge(user.role)}>{user.role}</Badge>
                          <Badge className={getStatutBadge(user.statut)}>{user.statut}</Badge>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Mail className="h-4 w-4 mr-2" />
                            {user.email}
                          </div>
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 mr-2" />
                            {user.telephone}
                          </div>
                          <p>
                            <span className="font-medium">Région:</span> {user.region}
                          </p>
                          <p>
                            <span className="font-medium">Dernière connexion:</span> {user.dernierConnexion}
                          </p>
                          <p>
                            <span className="font-medium">Membre depuis:</span> {user.dateCreation}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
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

          {filteredUtilisateurs.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun utilisateur trouvé</h3>
                <p className="text-gray-600 mb-4">Aucun utilisateur ne correspond à votre recherche.</p>
                <Button asChild>
                  <Link href="/utilisateurs/nouveau">
                    <Plus className="h-4 w-4 mr-2" />
                    Ajouter un utilisateur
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
