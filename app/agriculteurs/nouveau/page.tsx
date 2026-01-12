"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, User } from "lucide-react"
import Link from "next/link"

export default function NouvelAgriculteur() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    langue: "",
    region: "",
    ville: "",
    adresse: "",
    culture_principale: "",
    type_sol: "",
    superficie_totale: "",
    coordonnees_gps: "",
    notes: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Ici, vous intégrerez l'API pour sauvegarder les données
    console.log("Données à sauvegarder:", formData)
    alert("Agriculteur enregistré avec succès!")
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
              <Link href="/agriculteurs" className="text-green-600 font-medium">
                Agriculteurs
              </Link>
              <Link href="/parcelles" className="text-gray-600 hover:text-gray-900">
                Parcelles
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex items-center mb-8">
          <Button variant="outline" size="sm" asChild className="mr-4 bg-transparent">
            <Link href="/agriculteurs">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Nouvel agriculteur</h1>
            <p className="text-gray-600 mt-2">Enregistrer un nouveau producteur dans le système</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Informations personnelles */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Informations personnelles
                </CardTitle>
                <CardDescription>Données de base de l'agriculteur</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nom">Nom *</Label>
                    <Input
                      id="nom"
                      value={formData.nom}
                      onChange={(e) => handleInputChange("nom", e.target.value)}
                      placeholder="Nom de famille"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="prenom">Prénom *</Label>
                    <Input
                      id="prenom"
                      value={formData.prenom}
                      onChange={(e) => handleInputChange("prenom", e.target.value)}
                      placeholder="Prénom"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="telephone">Téléphone *</Label>
                    <Input
                      id="telephone"
                      type="tel"
                      value={formData.telephone}
                      onChange={(e) => handleInputChange("telephone", e.target.value)}
                      placeholder="+225 XX XX XX XX XX"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="email@exemple.com"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="langue">Langue préférée *</Label>
                  <Select value={formData.langue} onValueChange={(value) => handleInputChange("langue", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner une langue" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="francais">Français</SelectItem>
                      <SelectItem value="baoule">Baoulé</SelectItem>
                      <SelectItem value="malinke">Malinké</SelectItem>
                      <SelectItem value="dioula">Dioula</SelectItem>
                      <SelectItem value="bete">Bété</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Localisation */}
            <Card>
              <CardHeader>
                <CardTitle>Localisation</CardTitle>
                <CardDescription>Informations géographiques</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="region">Région *</Label>
                    <Select value={formData.region} onValueChange={(value) => handleInputChange("region", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner une région" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="abidjan">Abidjan</SelectItem>
                        <SelectItem value="bouake">Bouaké</SelectItem>
                        <SelectItem value="yamoussoukro">Yamoussoukro</SelectItem>
                        <SelectItem value="korhogo">Korhogo</SelectItem>
                        <SelectItem value="san-pedro">San-Pédro</SelectItem>
                        <SelectItem value="daloa">Daloa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="ville">Ville/Village</Label>
                    <Input
                      id="ville"
                      value={formData.ville}
                      onChange={(e) => handleInputChange("ville", e.target.value)}
                      placeholder="Nom de la ville ou village"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="adresse">Adresse complète</Label>
                  <Textarea
                    id="adresse"
                    value={formData.adresse}
                    onChange={(e) => handleInputChange("adresse", e.target.value)}
                    placeholder="Adresse détaillée"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="coordonnees_gps">Coordonnées GPS</Label>
                  <Input
                    id="coordonnees_gps"
                    value={formData.coordonnees_gps}
                    onChange={(e) => handleInputChange("coordonnees_gps", e.target.value)}
                    placeholder="Latitude, Longitude (ex: 5.3364, -4.0267)"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Informations agricoles */}
            <Card>
              <CardHeader>
                <CardTitle>Informations agricoles</CardTitle>
                <CardDescription>Détails sur l'activité agricole</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="culture_principale">Culture principale *</Label>
                    <Select
                      value={formData.culture_principale}
                      onValueChange={(value) => handleInputChange("culture_principale", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner une culture" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cacao">Cacao</SelectItem>
                        <SelectItem value="cafe">Café</SelectItem>
                        <SelectItem value="coton">Coton</SelectItem>
                        <SelectItem value="mais">Maïs</SelectItem>
                        <SelectItem value="riz">Riz</SelectItem>
                        <SelectItem value="igname">Igname</SelectItem>
                        <SelectItem value="manioc">Manioc</SelectItem>
                        <SelectItem value="banane">Banane</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="type_sol">Type de sol</Label>
                    <Select value={formData.type_sol} onValueChange={(value) => handleInputChange("type_sol", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner le type de sol" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="argileux">Argileux</SelectItem>
                        <SelectItem value="sableux">Sableux</SelectItem>
                        <SelectItem value="limoneux">Limoneux</SelectItem>
                        <SelectItem value="humifere">Humifère</SelectItem>
                        <SelectItem value="lateritique">Latéritique</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="superficie_totale">Superficie totale (hectares)</Label>
                  <Input
                    id="superficie_totale"
                    type="number"
                    step="0.1"
                    value={formData.superficie_totale}
                    onChange={(e) => handleInputChange("superficie_totale", e.target.value)}
                    placeholder="Ex: 2.5"
                  />
                </div>

                <div>
                  <Label htmlFor="notes">Notes additionnelles</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="Informations complémentaires..."
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex justify-end space-x-4">
              <Button variant="outline" asChild>
                <Link href="/agriculteurs">Annuler</Link>
              </Button>
              <Button type="submit">
                <Save className="h-4 w-4 mr-2" />
                Enregistrer
              </Button>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
