'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Plus, MoreVertical, DollarSign, Clock, Zap, BarChart3, TrendingUp, MessageSquare } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

type FeatureStatus = 'backlog' | 'todo' | 'in-progress' | 'testing' | 'done'

interface Feature {
  id: string
  title: string
  description: string
  storyPoints: number
  estimatedHours: number
  actualHours?: number
  status: FeatureStatus
  priority: 'low' | 'medium' | 'high' | 'critical'
  createdAt: Date
  aiEstimation?: string
}

interface ProjectSettings {
  hourlyRate: number
  pointToHourRatio: number
  projectName: string
}

const COLUMNS = [
  { id: 'backlog' as FeatureStatus, title: 'Backlog', color: 'bg-slate-500' },
  { id: 'todo' as FeatureStatus, title: 'Por Hacer', color: 'bg-blue-500' },
  { id: 'in-progress' as FeatureStatus, title: 'En Progreso', color: 'bg-yellow-500' },
  { id: 'testing' as FeatureStatus, title: 'Pruebas', color: 'bg-purple-500' },
  { id: 'done' as FeatureStatus, title: 'Hecho', color: 'bg-green-500' },
]

const PRIORITY_COLORS = {
  low: 'bg-gray-200 text-gray-800',
  medium: 'bg-blue-200 text-blue-800',
  high: 'bg-orange-200 text-orange-800',
  critical: 'bg-red-200 text-red-800',
}

const PRIORITY_LABELS = {
  low: 'Baja',
  medium: 'Media',
  high: 'Alta',
  critical: 'Crítica',
}

export default function SXPBoard() {
  const [features, setFeatures] = useState<Feature[]>([])
  const [settings, setSettings] = useState<ProjectSettings>({ hourlyRate: 50, pointToHourRatio: 1.5, projectName: 'Mi Proyecto SXP' })
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false)
  const [isAiDialogOpen, setIsAiDialogOpen] = useState(false)
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null)
  const [aiSuggestion, setAiSuggestion] = useState('')

  // Form state
  const [newFeature, setNewFeature] = useState({
    title: '',
    description: '',
    storyPoints: 3,
    estimatedHours: 4.5,
    priority: 'medium' as Feature['priority'],
  })

  // Load data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch features
        const featuresRes = await fetch('/api/features')
        if (featuresRes.ok) {
          const featuresData = await featuresRes.json()
          setFeatures(featuresData.map((f: any) => ({ ...f, createdAt: new Date(f.createdAt) })))
        }

        // Fetch settings
        const settingsRes = await fetch('/api/settings')
        if (settingsRes.ok) {
          const settingsData = await settingsRes.json()
          setSettings({
            hourlyRate: settingsData.hourlyRate,
            pointToHourRatio: settingsData.pointToHourRatio,
            projectName: settingsData.projectName,
          })
        }
      } catch (error) {
        console.error('Error loading data:', error)
      }
    }

    fetchData()
  }, [])

  const calculateCost = (feature: Feature): number => {
    const hours = feature.actualHours || feature.estimatedHours
    return hours * settings.hourlyRate
  }

  const getTotalCost = (): number => {
    return features.reduce((total, f) => total + calculateCost(f), 0)
  }

  const getTotalEstimatedHours = (): number => {
    return features.reduce((total, f) => total + f.estimatedHours, 0)
  }

  const getTotalActualHours = (): number => {
    return features.reduce((total, f) => total + (f.actualHours || 0), 0)
  }

  const getCompletedCost = (): number => {
    return features.filter(f => f.status === 'done').reduce((total, f) => total + calculateCost(f), 0)
  }

  const handleAddFeature = async () => {
    if (!newFeature.title.trim()) return

    try {
      const response = await fetch('/api/features', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newFeature.title,
          description: newFeature.description,
          storyPoints: newFeature.storyPoints,
          estimatedHours: newFeature.estimatedHours,
          priority: newFeature.priority,
        }),
      })

      if (response.ok) {
        const feature = await response.json()
        setFeatures([...features, { ...feature, createdAt: new Date(feature.createdAt) }])
        setNewFeature({ title: '', description: '', storyPoints: 3, estimatedHours: 4.5, priority: 'medium' })
        setIsAddDialogOpen(false)
      }
    } catch (error) {
      console.error('Error creating feature:', error)
    }
  }

  const handleMoveFeature = async (featureId: string, newStatus: FeatureStatus) => {
    try {
      const response = await fetch(`/api/features/${featureId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        setFeatures(features.map(f => f.id === featureId ? { ...f, status: newStatus } : f))
      }
    } catch (error) {
      console.error('Error moving feature:', error)
    }
  }

  const handleDeleteFeature = async (featureId: string) => {
    try {
      const response = await fetch(`/api/features/${featureId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setFeatures(features.filter(f => f.id !== featureId))
      }
    } catch (error) {
      console.error('Error deleting feature:', error)
    }
  }

  const handleUpdateActualHours = async (featureId: string, hours: number) => {
    try {
      const response = await fetch(`/api/features/${featureId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actualHours: hours }),
      })

      if (response.ok) {
        setFeatures(features.map(f => f.id === featureId ? { ...f, actualHours: hours } : f))
      }
    } catch (error) {
      console.error('Error updating actual hours:', error)
    }
  }

  const getAiEstimation = async (feature: Feature) => {
    setSelectedFeature(feature)
    setIsAiDialogOpen(true)
    setAiSuggestion('Analizando funcionalidad con IA...')

    try {
      const response = await fetch('/api/ai-estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: feature.title,
          description: feature.description,
          currentStoryPoints: feature.storyPoints,
          currentEstimatedHours: feature.estimatedHours,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setAiSuggestion(data.suggestion)
      } else {
        setAiSuggestion('Lo siento, no puedo generar una estimación en este momento. Por favor, intenta más tarde.')
      }
    } catch (error) {
      setAiSuggestion('Error al conectar con el servicio de IA. Por favor, verifica que el backend esté funcionando.')
    }
  }

  const applyAiEstimation = (storyPoints: number, estimatedHours: number) => {
    if (selectedFeature) {
      setFeatures(features.map(f => f.id === selectedFeature.id ? {
        ...f,
        storyPoints,
        estimatedHours,
        aiEstimation: aiSuggestion
      } : f))
      setIsAiDialogOpen(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                <Zap className="h-8 w-8 text-yellow-500" />
                SXP Kanban
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">Tu Ingeniero de Software Personal con IA</p>
            </div>
            <div className="flex items-center gap-3">
              <Dialog open={isSettingsDialogOpen} onOpenChange={setIsSettingsDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Configurar Precios
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Configuración de Costos</DialogTitle>
                    <DialogDescription>
                      Define tu tarifa por hora y la relación entre story points y horas
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div>
                      <Label>Nombre del Proyecto</Label>
                      <Input
                        value={settings.projectName}
                        onChange={async (e) => {
                          setSettings({ ...settings, projectName: e.target.value })
                          try {
                            await fetch('/api/settings', {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ projectName: e.target.value }),
                            })
                          } catch (error) {
                            console.error('Error updating project name:', error)
                          }
                        }}
                        placeholder="Mi Proyecto"
                      />
                    </div>
                    <div>
                      <Label>Tarifa por Hora (${settings.hourlyRate})</Label>
                      <Slider
                        value={[settings.hourlyRate]}
                        onValueChange={async ([value]) => {
                          setSettings({ ...settings, hourlyRate: value })
                          try {
                            await fetch('/api/settings', {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ hourlyRate: value }),
                            })
                          } catch (error) {
                            console.error('Error updating hourly rate:', error)
                          }
                        }}
                        min={10}
                        max={200}
                        step={5}
                        className="mt-2"
                      />
                      <div className="flex justify-between text-xs text-slate-500 mt-1">
                        <span>$10</span>
                        <span>$200</span>
                      </div>
                    </div>
                    <div>
                      <Label>Horas por Story Point ({settings.pointToHourRatio}h)</Label>
                      <Slider
                        value={[settings.pointToHourRatio]}
                        onValueChange={async ([value]) => {
                          setSettings({ ...settings, pointToHourRatio: value })
                          try {
                            await fetch('/api/settings', {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ pointToHourRatio: value }),
                            })
                          } catch (error) {
                            console.error('Error updating point to hour ratio:', error)
                          }
                        }}
                        min={0.5}
                        max={5}
                        step={0.5}
                        className="mt-2"
                      />
                      <div className="flex justify-between text-xs text-slate-500 mt-1">
                        <span>0.5h</span>
                        <span>5h</span>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200">
                    <Plus className="h-4 w-4 mr-2" />
                    Nueva Funcionalidad
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Agregar Nueva Funcionalidad</DialogTitle>
                    <DialogDescription>
                      Crea una nueva user story para tu proyecto SXP
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div>
                      <Label>Título *</Label>
                      <Input
                        value={newFeature.title}
                        onChange={(e) => setNewFeature({ ...newFeature, title: e.target.value })}
                        placeholder="Ej: Implementar sistema de login"
                      />
                    </div>
                    <div>
                      <Label>Descripción</Label>
                      <Textarea
                        value={newFeature.description}
                        onChange={(e) => setNewFeature({ ...newFeature, description: e.target.value })}
                        placeholder="Describe la funcionalidad..."
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Story Points ({newFeature.storyPoints})</Label>
                        <Slider
                          value={[newFeature.storyPoints]}
                          onValueChange={([value]) => setNewFeature({
                            ...newFeature,
                            storyPoints: value,
                            estimatedHours: value * settings.pointToHourRatio
                          })}
                          min={1}
                          max={13}
                          step={1}
                          className="mt-2"
                        />
                        <div className="flex justify-between text-xs text-slate-500 mt-1">
                          <span>1</span>
                          <span>13</span>
                        </div>
                      </div>
                      <div>
                        <Label>Horas Estimadas</Label>
                        <Input
                          type="number"
                          step="0.5"
                          value={newFeature.estimatedHours}
                          onChange={(e) => setNewFeature({
                            ...newFeature,
                            estimatedHours: parseFloat(e.target.value) || 0
                          })}
                          className="mt-2"
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Prioridad</Label>
                      <Select
                        value={newFeature.priority}
                        onValueChange={(value: Feature['priority']) => setNewFeature({ ...newFeature, priority: value })}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Baja</SelectItem>
                          <SelectItem value="medium">Media</SelectItem>
                          <SelectItem value="high">Alta</SelectItem>
                          <SelectItem value="critical">Crítica</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleAddFeature}>
                      Agregar
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Stats */}
      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="board" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="board">Tablero Kanban</TabsTrigger>
            <TabsTrigger value="dashboard">Dashboard y Métricas</TabsTrigger>
          </TabsList>

          <TabsContent value="board">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Costo Total</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                    ${getTotalCost().toFixed(2)}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {features.length} funcionalidades
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Costo Completado</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    ${getCompletedCost().toFixed(2)}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {features.filter(f => f.status === 'done').length} completadas
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Horas Totales</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-500" />
                    {getTotalEstimatedHours().toFixed(1)}h
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Estimadas: {getTotalEstimatedHours().toFixed(1)}h
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Progreso</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                    {features.length > 0 ? Math.round((features.filter(f => f.status === 'done').length / features.length) * 100) : 0}%
                  </div>
                  <Progress
                    value={features.length > 0 ? (features.filter(f => f.status === 'done').length / features.length) * 100 : 0}
                    className="mt-2"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Kanban Board */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {COLUMNS.map((column) => (
                <div key={column.id} className="flex flex-col h-full">
                  <div className={`flex items-center gap-2 mb-3 p-2 rounded-t-lg ${column.color} bg-opacity-20`}>
                    <div className={`w-3 h-3 rounded-full ${column.color}`} />
                    <h3 className="font-semibold text-slate-900 dark:text-slate-50">
                      {column.title}
                    </h3>
                    <Badge variant="secondary" className="ml-auto">
                      {features.filter(f => f.status === column.id).length}
                    </Badge>
                  </div>
                  <div className="flex-1 bg-slate-100 dark:bg-slate-800/50 rounded-lg p-3 space-y-3 min-h-[400px] max-h-[600px] overflow-y-auto">
                    {features
                      .filter((f) => f.status === column.id)
                      .sort((a, b) => {
                        const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 }
                        return priorityOrder[a.priority] - priorityOrder[b.priority]
                      })
                      .map((feature) => (
                        <Card key={feature.id} className="hover:shadow-md transition-shadow">
                          <CardHeader className="pb-2 px-3 pt-3">
                            <div className="flex items-start justify-between gap-2">
                              <CardTitle className="text-sm font-semibold line-clamp-2">
                                {feature.title}
                              </CardTitle>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                    <MoreVertical className="h-3 w-3" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  {COLUMNS.map((col) => col.id !== feature.status && (
                                    <DropdownMenuItem
                                      key={col.id}
                                      onClick={() => handleMoveFeature(feature.id, col.id)}
                                    >
                                      Mover a {col.title}
                                    </DropdownMenuItem>
                                  ))}
                                  <DropdownMenuItem
                                    onClick={() => handleDeleteFeature(feature.id)}
                                    className="text-red-600"
                                  >
                                    Eliminar
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                            <CardDescription className="text-xs line-clamp-2">
                              {feature.description}
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="px-3 pb-3 space-y-2">
                            <div className="flex items-center justify-between">
                              <Badge className={PRIORITY_COLORS[feature.priority]}>
                                {PRIORITY_LABELS[feature.priority]}
                              </Badge>
                              <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                                <Zap className="h-3 w-3" />
                                {feature.storyPoints} SP
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-600 dark:text-slate-400">
                                <Clock className="h-3 w-3 inline mr-1" />
                                {feature.estimatedHours}h
                              </span>
                              <span className="font-semibold text-slate-900 dark:text-slate-50">
                                ${calculateCost(feature).toFixed(0)}
                              </span>
                            </div>
                            {feature.status === 'done' && (
                              <div className="pt-2 border-t">
                                <div className="flex items-center gap-2">
                                  <Label className="text-xs">Horas reales:</Label>
                                  <Input
                                    type="number"
                                    step="0.5"
                                    value={feature.actualHours || ''}
                                    onChange={(e) => handleUpdateActualHours(feature.id, parseFloat(e.target.value) || 0)}
                                    className="h-6 text-xs w-20"
                                    placeholder="0"
                                  />
                                </div>
                              </div>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full mt-2"
                              onClick={() => getAiEstimation(feature)}
                            >
                              <MessageSquare className="h-3 w-3 mr-1" />
                              AI Estimación
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="dashboard">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Resumen del Proyecto: {settings.projectName}
                  </CardTitle>
                  <CardDescription>
                    Análisis detallado de costos y progreso
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900 dark:text-slate-50">Distribución por Estado</h4>
                      {COLUMNS.map((column) => {
                        const count = features.filter(f => f.status === column.id).length
                        const cost = features.filter(f => f.status === column.id).reduce((total, f) => total + calculateCost(f), 0)
                        return (
                          <div key={column.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className={`w-3 h-3 rounded-full ${column.color}`} />
                              <span className="text-sm">{column.title}</span>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-sm">{count} items</div>
                              <div className="text-xs text-slate-600 dark:text-slate-400">${cost.toFixed(2)}</div>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900 dark:text-slate-50">Análisis de Tiempo</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                          <span className="text-sm">Tiempo Estimado Total</span>
                          <span className="font-semibold">{getTotalEstimatedHours().toFixed(1)}h</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                          <span className="text-sm">Tiempo Real Invertido</span>
                          <span className="font-semibold">{getTotalActualHours().toFixed(1)}h</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
                          <span className="text-sm">Diferencia</span>
                          <span className={`font-semibold ${(getTotalEstimatedHours() - getTotalActualHours()) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {(getTotalEstimatedHours() - getTotalActualHours()).toFixed(1)}h
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900 dark:text-slate-50">Métricas de Costos</h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Tarifa por Hora</div>
                          <div className="text-2xl font-bold">${settings.hourlyRate}/h</div>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Ratio SP/Hora</div>
                          <div className="text-2xl font-bold">{settings.pointToHourRatio}h</div>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Costo Promedio por Feature</div>
                          <div className="text-2xl font-bold">
                            ${features.length > 0 ? (getTotalCost() / features.length).toFixed(2) : '0.00'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Detalle de Funcionalidades
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3 font-medium">Funcionalidad</th>
                          <th className="text-left p-3 font-medium">Estado</th>
                          <th className="text-left p-3 font-medium">SP</th>
                          <th className="text-left p-3 font-medium">Horas Est</th>
                          <th className="text-left p-3 font-medium">Horas Real</th>
                          <th className="text-right p-3 font-medium">Costo</th>
                        </tr>
                      </thead>
                      <tbody>
                        {features.map((feature) => {
                          const column = COLUMNS.find(c => c.id === feature.status)
                          return (
                            <tr key={feature.id} className="border-b hover:bg-slate-50 dark:hover:bg-slate-800/50">
                              <td className="p-3 font-medium">{feature.title}</td>
                              <td className="p-3">
                                <Badge variant="outline" className="text-xs">
                                  {column?.title}
                                </Badge>
                              </td>
                              <td className="p-3">{feature.storyPoints}</td>
                              <td className="p-3">{feature.estimatedHours}h</td>
                              <td className="p-3">{feature.actualHours ? `${feature.actualHours}h` : '-'}</td>
                              <td className="p-3 text-right font-semibold">${calculateCost(feature).toFixed(2)}</td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* AI Estimation Dialog */}
      <Dialog open={isAiDialogOpen} onOpenChange={setIsAiDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-500" />
              Estimación con IA
            </DialogTitle>
            <DialogDescription>
              Tu asistente de IA analiza la funcionalidad y sugiere mejores estimaciones
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {selectedFeature && (
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <h4 className="font-semibold mb-2">{selectedFeature.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">{selectedFeature.description}</p>
                <div className="flex gap-4 mt-3 text-sm">
                  <span><strong>SP actual:</strong> {selectedFeature.storyPoints}</span>
                  <span><strong>Horas actuales:</strong> {selectedFeature.estimatedHours}h</span>
                </div>
              </div>
            )}
            <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
              <div className="prose prose-sm dark:prose-invert">
                {aiSuggestion.split('\n').map((line, i) => (
                  <p key={i} className="mb-2">{line}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsAiDialogOpen(false)}>
              Cerrar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
