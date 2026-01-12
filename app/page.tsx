"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import {
  Users,
  MapPin,
  Thermometer,
  TrendingUp,
  Bell,
  AlertTriangle,
  XCircle,
  Cloud,
  Leaf,
  BarChart3,
  Activity,
  Zap,
  Target,
} from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  const stats = [
    {
      title: "Agriculteurs",
      value: "1,247",
      change: "+12%",
      changeType: "positive",
      icon: Users,
      color: "bg-blue-500",
      href: "/agriculteurs",
    },
    {
      title: "Parcelles actives",
      value: "856",
      change: "+8%",
      changeType: "positive",
      icon: MapPin,
      color: "bg-green-500",
      href: "/parcelles",
    },
    {
      title: "Capteurs connectés",
      value: "324",
      change: "+15%",
      changeType: "positive",
      icon: Thermometer,
      color: "bg-orange-500",
      href: "/capteurs",
    },
    {
      title: "Recommandations",
      value: "2,156",
      change: "+23%",
      changeType: "positive",
      icon: Target,
      color: "bg-purple-500",
      href: "/irrigation",
    },
  ]

  const recentAlerts = [
    {
      id: 1,
      type: "Critique",
      title: "Capteur hors ligne",
      message: "SENS003 - Parcelle Café Principal",
      time: "Il y a 2h",
      severity: "high",
      icon: XCircle,
    },
    {
      id: 2,
      type: "Attention",
      title: "Humidité critique",
      message: "Parcelle Cacao Nord - 35%",
      time: "Il y a 4h",
      severity: "medium",
      icon: AlertTriangle,
    },
    {
      id: 3,
      type: "Info",
      title: "Prévision météo",
      message: "Pluie prévue demain - Abidjan",
      time: "Il y a 6h",
      severity: "low",
      icon: Cloud,
    },
  ]

  const systemHealth = [
    { name: "Capteurs actifs", value: 92, color: "bg-green-500" },
    { name: "Connectivité réseau", value: 98, color: "bg-blue-500" },
    { name: "Base de données", value: 100, color: "bg-emerald-500" },
    { name: "API Services", value: 95, color: "bg-purple-500" },
  ]

  const topCultures = [
    { name: "Cacao", parcelles: 245, pourcentage: 35, color: "bg-amber-500" },
    { name: "Café", parcelles: 189, pourcentage: 27, color: "bg-orange-500" },
    { name: "Coton", parcelles: 156, pourcentage: 22, color: "bg-blue-500" },
    { name: "Maïs", parcelles: 112, pourcentage: 16, color: "bg-yellow-500" },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Tableau de bord SmartCulture</h1>
                <p className="text-gray-600">Vue d'ensemble de votre écosystème agricole intelligent</p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Link key={index} href={stat.href}>
                  <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                      <div className={`h-10 w-10 rounded-full ${stat.color} flex items-center justify-center`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      <div className="flex items-center text-sm">
                        <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-green-600 font-medium">{stat.change}</span>
                        <span className="text-gray-500 ml-1">ce mois</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Recent Alerts */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2 text-orange-500" />
                  Alertes récentes
                </CardTitle>
                <CardDescription>Notifications importantes du système</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAlerts.map((alert) => {
                    const Icon = alert.icon
                    return (
                      <div
                        key={alert.id}
                        className={`flex items-start space-x-4 p-4 rounded-lg ${
                          alert.severity === "high"
                            ? "bg-red-50"
                            : alert.severity === "medium"
                              ? "bg-yellow-50"
                              : "bg-blue-50"
                        }`}
                      >
                        <Icon
                          className={`h-5 w-5 mt-0.5 ${
                            alert.severity === "high"
                              ? "text-red-600"
                              : alert.severity === "medium"
                                ? "text-yellow-600"
                                : "text-blue-600"
                          }`}
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <Badge
                              variant={alert.severity === "high" ? "destructive" : "secondary"}
                              className="text-xs"
                            >
                              {alert.type}
                            </Badge>
                            <span className="text-xs text-gray-500">{alert.time}</span>
                          </div>
                          <h4 className="font-medium text-gray-900">{alert.title}</h4>
                          <p className="text-sm text-gray-600">{alert.message}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/alertes">Voir toutes les alertes</Link>
                </Button>
              </CardContent>
            </Card>

            {/* System Health */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-green-500" />
                  État du système
                </CardTitle>
                <CardDescription>Performance des services</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {systemHealth.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700">{item.name}</span>
                      <span className="text-gray-900 font-semibold">{item.value}%</span>
                    </div>
                    <Progress value={item.value} className="h-2" />
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/securite">
                    <Zap className="h-4 w-4 mr-2" />
                    Diagnostics complets
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Additional Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Top Cultures */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-emerald-500" />
                  Répartition des cultures
                </CardTitle>
                <CardDescription>Distribution par type de culture</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topCultures.map((culture, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${culture.color}`}></div>
                        <span className="font-medium text-gray-700">{culture.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{culture.parcelles} parcelles</span>
                        <span className="text-sm font-semibold text-gray-900">{culture.pourcentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/analytiques">Voir analyses détaillées</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Weather Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Cloud className="h-5 w-5 mr-2 text-sky-500" />
                  Conditions météorologiques
                </CardTitle>
                <CardDescription>Résumé des principales régions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-sky-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">28°C</div>
                      <div className="text-sm text-gray-600">Abidjan</div>
                      <div className="text-xs text-blue-500">Nuageux</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">31°C</div>
                      <div className="text-sm text-gray-600">Bouaké</div>
                      <div className="text-xs text-orange-500">Ensoleillé</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">75%</div>
                      <div className="text-sm text-gray-600">Humidité moy.</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">12km/h</div>
                      <div className="text-sm text-gray-600">Vent moy.</div>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/meteo">Prévisions détaillées</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
