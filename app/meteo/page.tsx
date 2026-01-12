"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Cloud, Sun, CloudRain, Wind, Droplets, Eye, Gauge, Calendar, MapPin } from "lucide-react"
import Link from "next/link"

export default function Meteo() {
  const currentWeather = {
    temperature: 28,
    humidity: 75,
    windSpeed: 12,
    pressure: 1013,
    visibility: 10,
    condition: "Partiellement nuageux",
    icon: Cloud,
  }

  const forecast = [
    {
      day: "Aujourd'hui",
      date: "16 Jan",
      high: 30,
      low: 22,
      condition: "Ensoleillé",
      icon: Sun,
      precipitation: 0,
    },
    {
      day: "Demain",
      date: "17 Jan",
      high: 29,
      low: 21,
      condition: "Nuageux",
      icon: Cloud,
      precipitation: 20,
    },
    {
      day: "Jeudi",
      date: "18 Jan",
      high: 27,
      low: 20,
      condition: "Pluie",
      icon: CloudRain,
      precipitation: 80,
    },
    {
      day: "Vendredi",
      date: "19 Jan",
      high: 26,
      low: 19,
      condition: "Pluie",
      icon: CloudRain,
      precipitation: 90,
    },
    {
      day: "Samedi",
      date: "20 Jan",
      high: 28,
      low: 21,
      condition: "Nuageux",
      icon: Cloud,
      precipitation: 30,
    },
  ]

  const regions = [
    {
      name: "Abidjan",
      temperature: 28,
      condition: "Nuageux",
      precipitation: 20,
      icon: Cloud,
    },
    {
      name: "Bouaké",
      temperature: 31,
      condition: "Ensoleillé",
      precipitation: 0,
      icon: Sun,
    },
    {
      name: "Yamoussoukro",
      temperature: 29,
      condition: "Pluie",
      precipitation: 75,
      icon: CloudRain,
    },
    {
      name: "Korhogo",
      temperature: 33,
      condition: "Ensoleillé",
      precipitation: 5,
      icon: Sun,
    },
  ]

  const alerts = [
    {
      id: 1,
      type: "Pluie",
      region: "Yamoussoukro",
      message: "Fortes pluies prévues dans les prochaines 24h",
      severity: "medium",
      time: "Dans 6h",
    },
    {
      id: 2,
      type: "Sécheresse",
      region: "Korhogo",
      message: "Période sèche prolongée - irrigation recommandée",
      severity: "high",
      time: "Maintenant",
    },
  ]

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
              <Link href="/meteo" className="text-green-600 font-medium">
                Météo
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Données météorologiques</h1>
            <p className="text-gray-600 mt-2">Conditions actuelles et prévisions pour la Côte d'Ivoire</p>
          </div>
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Historique
          </Button>
        </div>

        {/* Current Weather */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Cloud className="h-6 w-6 mr-2 text-blue-600" />
              Conditions actuelles - Abidjan
            </CardTitle>
            <CardDescription>Dernière mise à jour: 16 janvier 2024, 14:30</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              <div className="lg:col-span-2 text-center">
                <div className="flex items-center justify-center mb-4">
                  <currentWeather.icon className="h-16 w-16 text-blue-600" />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{currentWeather.temperature}°C</div>
                <div className="text-gray-600">{currentWeather.condition}</div>
              </div>

              <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Droplets className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold">{currentWeather.humidity}%</div>
                  <div className="text-sm text-gray-600">Humidité</div>
                </div>

                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Wind className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold">{currentWeather.windSpeed} km/h</div>
                  <div className="text-sm text-gray-600">Vent</div>
                </div>

                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <Gauge className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold">{currentWeather.pressure} hPa</div>
                  <div className="text-sm text-gray-600">Pression</div>
                </div>

                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <Eye className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold">{currentWeather.visibility} km</div>
                  <div className="text-sm text-gray-600">Visibilité</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 5-Day Forecast */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Prévisions 5 jours</CardTitle>
                <CardDescription>Prévisions détaillées pour Abidjan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {forecast.map((day, index) => {
                    const Icon = day.icon
                    return (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="text-sm font-medium w-20">{day.day}</div>
                          <div className="text-sm text-gray-600 w-16">{day.date}</div>
                          <Icon className="h-6 w-6 text-blue-600" />
                          <div className="text-sm text-gray-600 min-w-0 flex-1">{day.condition}</div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-sm text-blue-600">{day.precipitation}%</div>
                          <div className="text-sm font-medium">
                            {day.high}°/{day.low}°
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Regional Weather */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Autres régions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {regions.map((region, index) => {
                    const Icon = region.icon
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Icon className="h-5 w-5 text-blue-600" />
                          <div>
                            <div className="font-medium text-sm">{region.name}</div>
                            <div className="text-xs text-gray-600">{region.condition}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{region.temperature}°C</div>
                          <div className="text-xs text-blue-600">{region.precipitation}%</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Weather Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="text-orange-600">Alertes météo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-3 rounded-lg border-l-4 ${
                        alert.severity === "high" ? "bg-red-50 border-l-red-500" : "bg-yellow-50 border-l-yellow-500"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <Badge variant={alert.severity === "high" ? "destructive" : "secondary"}>{alert.type}</Badge>
                        <span className="text-xs text-gray-500">{alert.time}</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900 mb-1">{alert.region}</div>
                      <div className="text-sm text-gray-600">{alert.message}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
