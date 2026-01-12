"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Users,
  MapPin,
  Thermometer,
  Droplets,
  BookOpen,
  BarChart3,
  Bell,
  FileText,
  Settings,
  Shield,
  Cloud,
  Leaf,
  Menu,
  X,
  Home,
  Bot,
  TrendingUp,
  AlertTriangle,
} from "lucide-react"

const navigation = [
  {
    name: "Tableau de bord",
    href: "/",
    icon: Home,
    color: "text-emerald-600",
  },
  {
    name: "Gestion",
    items: [
      {
        name: "Utilisateurs",
        href: "/utilisateurs",
        icon: Users,
        color: "text-blue-600",
      },
      {
        name: "Agriculteurs",
        href: "/agriculteurs",
        icon: Users,
        color: "text-green-600",
      },
      {
        name: "Parcelles",
        href: "/parcelles",
        icon: MapPin,
        color: "text-orange-600",
      },
    ],
  },
  {
    name: "Monitoring",
    items: [
      {
        name: "Capteurs IoT",
        href: "/capteurs",
        icon: Thermometer,
        color: "text-red-600",
      },
      {
        name: "Données Météo",
        href: "/meteo",
        icon: Cloud,
        color: "text-sky-600",
      },
      {
        name: "Irrigation",
        href: "/irrigation",
        icon: Droplets,
        color: "text-cyan-600",
      },
    ],
  },
  {
    name: "Intelligence",
    items: [
      {
        name: "Conseils Agronomiques",
        href: "/conseils",
        icon: BookOpen,
        color: "text-purple-600",
      },
      {
        name: "Chatbot IA",
        href: "/chatbot",
        icon: Bot,
        color: "text-indigo-600",
      },
      {
        name: "Analyses",
        href: "/analyses",
        icon: TrendingUp,
        color: "text-pink-600",
      },
    ],
  },
  {
    name: "Communication",
    items: [
      {
        name: "Notifications",
        href: "/notifications",
        icon: Bell,
        color: "text-yellow-600",
      },
      {
        name: "Alertes",
        href: "/alertes",
        icon: AlertTriangle,
        color: "text-red-500",
      },
    ],
  },
  {
    name: "Rapports",
    items: [
      {
        name: "Rapports",
        href: "/rapports",
        icon: FileText,
        color: "text-gray-600",
      },
      {
        name: "Analytiques",
        href: "/analytiques",
        icon: BarChart3,
        color: "text-teal-600",
      },
    ],
  },
  {
    name: "Administration",
    items: [
      {
        name: "Paramètres",
        href: "/parametres",
        icon: Settings,
        color: "text-gray-500",
      },
      {
        name: "Sécurité",
        href: "/securite",
        icon: Shield,
        color: "text-red-700",
      },
    ],
  },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="sm"
        className="fixed top-4 left-4 z-50 md:hidden bg-white shadow-md"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden" onClick={() => setIsMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed left-0 top-0 z-40 h-full w-72 transform bg-white shadow-xl transition-transform duration-300 ease-in-out md:relative md:translate-x-0",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
          className,
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-center border-b bg-gradient-to-r from-emerald-600 to-green-600 px-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                <Leaf className="h-6 w-6 text-emerald-600" />
              </div>
              <span className="text-xl font-bold text-white">SmartCulture</span>
            </Link>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 px-4 py-6">
            <nav className="space-y-6">
              {navigation.map((section) => (
                <div key={section.name}>
                  {section.href ? (
                    <Link
                      href={section.href}
                      className={cn(
                        "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100",
                        pathname === section.href
                          ? "bg-emerald-50 text-emerald-700"
                          : "text-gray-700 hover:text-gray-900",
                      )}
                      onClick={() => setIsMobileOpen(false)}
                    >
                      <section.icon className={cn("h-5 w-5", section.color)} />
                      {section.name}
                    </Link>
                  ) : (
                    <>
                      <h3 className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        {section.name}
                      </h3>
                      <div className="mt-2 space-y-1">
                        {section.items?.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                              "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100",
                              pathname === item.href
                                ? "bg-emerald-50 text-emerald-700"
                                : "text-gray-700 hover:text-gray-900",
                            )}
                            onClick={() => setIsMobileOpen(false)}
                          >
                            <item.icon className={cn("h-4 w-4", item.color)} />
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </nav>
          </ScrollArea>

          {/* User info */}
          <div className="border-t p-4">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
                <span className="text-sm font-medium text-emerald-700">JD</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Jean Dupont</p>
                <p className="text-xs text-gray-500 truncate">Technicien Agricole</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
