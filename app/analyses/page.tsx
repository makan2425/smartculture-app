"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Activity,
  Target,
  Calendar,
  Download,
  Filter,
  Leaf,
  Droplets,
  Thermometer,
  Users,
  MapPin,
} from "lucide-react"

export default function Analyses() {
  const performanceData = [
    {
      culture: "Cacao",
      parcelles: 245,
      rendementMoyen: 1.2,
      rendementCible: 1.5,
      progression: 80,
      tendance: "up",
      couleur: "bg-amber-500",
    },
    {
      culture: "Café",
      parcelles: 189,
      rendementMoyen: 0.8,
      rendementCible: 1.0,
      progression: 80,
      tendance: "up",
      couleur: "bg-orange-500",
    },
    {
      culture: "Coton",
      parcelles: 156,
      rendementMoyen: 2.1,
      rendementCible: 2.5,
      progression: 84,
      tendance: "up",
      couleur: "bg-blue-500",
    },
    {
      culture: "Maïs",
      parcelles: 112,
      rendementMoyen: 3.2,
      rendementCible: 4.0,
      progression: 80,
      tendance: "down",
      couleur: "bg-yellow-500",
    },
  ]

  const regionStats = [
    { region: "Abidjan", agriculteurs: 312, parcelles: 245, rendement: 1.8, croissance: 12 },
    { region: "Bouaké", agriculteurs: 289, parcelles: 198, rendement: 2.1, croissance: 8 },
    { region: "Korhogo", agriculteurs: 234, parcelles: 187, rendement: 1.9, croissance: 15 },
    { region: "Yamoussoukro", agriculteurs: 198, parcelles: 156, rendement: 2.3, croissance: 6 },
  ]

  const indicateursEnvironnementaux = [
    {
      nom: "Température moyenne",
      valeur: "29.5°C",
      variation: "+1.2°C",
      tendance: "up",
      icon: Thermometer,
      couleur: "text-red-600",
    },
    {
      nom: "Humidité moyenne",
      valeur: "68%",
      variation: "-3%",
      tendance: "down",
      icon: Droplets,
      couleur: "text-blue-600",
    },
    {
      nom: "Précipitations",
      valeur: "145mm",
      variation: "+12mm",
      tendance: "up",
      icon: Activity,
      couleur: "text-green-600",
    },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analyses et Insights</h1>
              <p className="text-gray-600 mt-2">Analyses approfondies des performances agricoles</p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtres
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Période
              </Button>
              <Button size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exporter
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Rendement global</p>
                    <p className="text-2xl font-bold text-gray-900">1.85 t/ha</p>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +8.5% ce mois
                    </div>
                  </div>
                  <Target className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Efficacité irrigation</p>
                    <p className="text-2xl font-bold text-gray-900">87%</p>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +12% ce mois
                    </div>
                  </div>
                  <Droplets className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Adoption conseils</p>
                    <p className="text-2xl font-bold text-gray-900">73%</p>
                    <div className="flex items-center text-sm text-red-600">
                      <TrendingDown className="h-3 w-3 mr-1" />
                      -2% ce mois
                    </div>
                  </div>
                  <Activity className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Satisfaction</p>
                    <p className="text-2xl font-bold text-gray-900">4.2/5</p>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +0.3 ce mois
                    </div>
                  </div>
                  <Users className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance par Culture */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-emerald-600" />
                Performance par culture
              </CardTitle>
              <CardDescription>Analyse des rendements et progression vers les objectifs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {performanceData.map((culture, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full ${culture.couleur}`}></div>
                        <span className="font-medium text-gray-900">{culture.culture}</span>
                        <Badge variant="outline">{culture.parcelles} parcelles</Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-gray-600">
                          {culture.rendementMoyen} / {culture.rendementCible} t/ha
                        </span>
                        <div className="flex items-center">
                          {culture.tendance === "up" ? (
                            <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                          )}
                          <span className={culture.tendance === "up" ? "text-green-600" : "text-red-600"}>
                            {culture.progression}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <Progress value={culture.progression} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Performance par Région */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-blue-600" />
                  Performance par région
                </CardTitle>
                <CardDescription>Comparaison des performances régionales</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {regionStats.map((region, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900">{region.region}</h4>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>
                            {region.agriculteurs} agriculteurs • {region.parcelles} parcelles
                          </p>
                          <p className="font-semibold text-green-600">{region.rendement} t/ha moyenne</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-sm text-green-600">
                          <TrendingUp className="h-3 w-3 mr-1" />+{region.croissance}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Indicateurs Environnementaux */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Leaf className="h-5 w-5 mr-2 text-green-600" />
                  Indicateurs environnementaux
                </CardTitle>
                <CardDescription>Conditions climatiques et leur impact</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {indicateursEnvironnementaux.map((indicateur, index) => {
                    const Icon = indicateur.icon
                    return (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                            <Icon className={`h-5 w-5 ${indicateur.couleur}`} />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{indicateur.nom}</p>
                            <p className="text-2xl font-bold text-gray-900">{indicateur.valeur}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div
                            className={`flex items-center text-sm ${
                              indicateur.tendance === "up" ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {indicateur.tendance === "up" ? (
                              <TrendingUp className="h-3 w-3 mr-1" />
                            ) : (
                              <TrendingDown className="h-3 w-3 mr-1" />
                            )}
                            {indicateur.variation}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommandations basées sur les analyses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2 text-purple-600" />
                Recommandations stratégiques
              </CardTitle>
              <CardDescription>Actions suggérées basées sur les analyses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Optimisation irrigation - Région Korhogo</h4>
                  <p className="text-sm text-blue-700">
                    Augmentation de 15% du rendement possible avec amélioration du système d'irrigation pour les
                    parcelles de coton.
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Formation agriculteurs - Culture du cacao</h4>
                  <p className="text-sm text-green-700">
                    Potentiel d'amélioration de 25% du rendement avec formation sur les nouvelles techniques de
                    plantation.
                  </p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-medium text-yellow-900 mb-2">Diversification cultures - Région Abidjan</h4>
                  <p className="text-sm text-yellow-700">
                    Opportunité de diversification vers les cultures maraîchères pour optimiser les revenus.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
