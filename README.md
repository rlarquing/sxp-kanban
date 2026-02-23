# ⚡ SXP Kanban - Tu Ingeniero de Software Personal con IA

Una aplicación web completa para practicar la metodología **SXP (eXtreme Programming)** con tablero Kanban y cálculo de costos en tiempo real. Tu asistente de IA te ayuda a estimar funcionalidades como un ingeniero de software experimentado.

## 🎯 Características

### 📋 Tablero Kanban Interactivo
- **5 Columnas XP**: Backlog, Por Hacer, En Progreso, Pruebas, Hecho
- Movimiento fluido de funcionalidades entre estados
- Ordenamiento automático por prioridad

### 💰 Sistema de Costos Dinámico
- Configuración de tarifa por hora personalizada ($10 - $200)
- Ratio ajustable de Story Points a horas (0.5h - 5h)
- Cálculo automático de costos por funcionalidad
- Dashboard con métricas financieras en tiempo real

### 🎯 Gestión de Funcionalidades
- **Story Points** usando escala Fibonacci (1, 2, 3, 5, 8, 13)
- Estimación de horas automática basada en story points
- Prioridades: Baja, Media, Alta, Crítica
- Registro de horas reales para comparación con estimaciones

### 🤖 IA para Estimaciones Inteligentes
- Análisis automático de complejidad técnica
- Sugerencias de Story Points más precisas
- Identificación de riesgos y consideraciones
- Consejos específicos de metodología XP

### 📊 Dashboard y Métricas
- Costo total del proyecto
- Costo de funcionalidades completadas
- Horas estimadas vs horas reales
- Distribución de costos por estado
- Progreso en porcentaje
- Tabla detallada de todas las funcionalidades

### 💾 Persistencia de Datos
- Base de datos SQLite con Prisma ORM
- Datos guardados automáticamente
- Configuraciones de proyecto personalizables

## 🛠 Tecnologías Utilizadas

- **Framework**: Next.js 16 con App Router
- **Lenguaje**: TypeScript 5
- **Estilos**: Tailwind CSS 4 + shadcn/ui
- **Base de Datos**: SQLite + Prisma ORM
- **IA**: z-ai-web-dev-sdk para estimaciones
- **Iconos**: Lucide React

## 🚀 Instalación

### Con NPM (Recomendado para la mayoría de usuarios)

```bash
# Instalar dependencias
npm install

# Configurar base de datos
npx prisma db push

# Iniciar servidor de desarrollo
npm run dev
```

### Con Bun (Más rápido, opcional)

```bash
# Instalar dependencias
bun install

# Configurar base de datos
bun run db:push

# Iniciar servidor de desarrollo
bun run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📝 Comandos Disponibles

| Comando | NPM | Bun | Descripción |
|---------|-----|-----|-------------|
| Instalar dependencias | `npm install` | `bun install` | Instala todas las dependencias del proyecto |
| Desarrollo | `npm run dev` | `bun run dev` | Inicia el servidor en modo desarrollo |
| Producción | `npm run build` | `bun run build` | Construye la aplicación para producción |
| Iniciar prod | `npm start` | `bun start` | Inicia el servidor en modo producción |
| Linter | `npm run lint` | `bun run lint` | Verifica la calidad del código |
| DB Push | `npx prisma db push` | `bun run db:push` | Sincroniza el esquema con la BD |
| DB Generate | `npx prisma generate` | `bun run db:generate` | Genera el cliente Prisma |

## 📖 Uso

### 1. Configurar tu Proyecto
- Haz clic en "Configurar Precios"
- Ajusta tu tarifa por hora
- Define el ratio de Story Points a horas
- Personaliza el nombre del proyecto

### 2. Agregar Funcionalidades
- Clic en "Nueva Funcionalidad"
- Describe lo que quieres construir
- Ajusta Story Points (escala Fibonacci)
- Establece la prioridad

### 3. Usar la IA para Estimaciones
- Clic en "AI Estimación" en cualquier funcionalidad
- La IA analiza complejidad y riesgos
- Recibe sugerencias de Story Points y horas
- Revisa la justificación detallada

### 4. Gestionar el Flujo de Trabajo
- Usa el menú (⋮) para mover funcionalidades
- Sigue el flujo XP: Backlog → Por Hacer → En Progreso → Pruebas → Hecho
- Registra horas reales al completar

### 5. Analizar Métricas
- Ve a "Dashboard y Métricas"
- Revisa costos totales y por estado
- Compara tiempo estimado vs real
- Identifica áreas de mejora

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── api/
│   │   ├── features/           # API CRUD de funcionalidades
│   │   ├── settings/           # API de configuración
│   │   └── ai-estimate/        # API de estimación con IA
│   └── page.tsx                # Página principal (Tablero Kanban)
├── components/
│   └── ui/                     # Componentes shadcn/ui
├── lib/
│   └── db.ts                   # Cliente Prisma
└── ...
prisma/
└── schema.prisma               # Esquema de base de datos
```

## 🗄️ Base de Datos

### Modelos

**Feature**
- id: Identificador único
- title: Título de la funcionalidad
- description: Descripción detallada
- storyPoints: Puntos de historia (Fibonacci)
- estimatedHours: Horas estimadas
- actualHours: Horas reales (opcional)
- status: Estado en el flujo XP
- priority: Nivel de prioridad
- aiEstimation: Análisis de IA (opcional)

**ProjectSettings**
- id: Identificador único
- projectName: Nombre del proyecto
- hourlyRate: Tarifa por hora
- pointToHourRatio: Ratio SP a horas

## 🎨 Principios de XP Implementados

1. **Planning Game**: Estimación con Story Points
2. **Small Releases**: División en funcionalidades manejables
3. **Metaphor**: Estructura clara del proyecto
4. **Simple Design**: Interfaz intuitiva y funcional
5. **Testing**: Columna dedicada a pruebas
6. **Refactoring**: Revisión y ajuste de estimaciones con IA
7. **Pair Programming**: Asistencia de IA como par virtual
8. **Collective Ownership**: Visibilidad completa del proyecto
9. **Continuous Integration**: Actualización en tiempo real
10. **Sustainable Pace**: Seguimiento de horas reales vs estimadas

## 🔧 Configuración de Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
DATABASE_URL="file:./db/custom.db"
ZAI_API_KEY="tu-api-key-aqui"
```

## 📝 Notas Importantes

- La aplicación usa **localStorage** como fallback y **SQLite** como persistencia principal
- Las estimaciones de IA requieren una API key válida de z-ai-web-dev-sdk
- Los datos se guardan automáticamente en la base de datos
- El archivo de base de datos se encuentra en `db/custom.db`

## 🤝 Contribuciones

Este proyecto está diseñado para uso personal, pero si deseas mejorarlo:
1. Haz fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de uso personal. Siéntete libre de adaptarlo a tus necesidades.

## 🙏 Agradecimientos

- Desarrollado con la ayuda de [Z.ai](https://chat.z.ai)
- UI components de [shadcn/ui](https://ui.shadcn.com)
- Iconos de [Lucide](https://lucide.dev)

---

**¡Construido con ❤️ para practicar XP y mejorar tus habilidades de estimación!** 🚀
