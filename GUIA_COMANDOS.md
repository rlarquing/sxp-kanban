# 📋 Guía de Comandos: NPM vs Bun

Este proyecto es 100% compatible tanto con **NPM** como con **Bun**. Elige el que prefieras.

---

## 🚀 Comandos de Instalación y Configuración

### Primeros pasos

| Acción | NPM | Bun |
|--------|-----|-----|
| Instalar dependencias | `npm install` | `bun install` |
| Configurar base de datos | `npx prisma db push` | `bun run db:push` |
| Generar cliente Prisma | `npx prisma generate` | `bun run db:generate` |
| Crear migración | `npx prisma migrate dev` | `bun run db:migrate` |
| Resetear base de datos | `npx prisma migrate reset` | `bun run db:reset` |

### Desarrollo y Producción

| Acción | NPM | Bun |
|--------|-----|-----|
| Iniciar desarrollo | `npm run dev` | `bun run dev` |
| Construir para prod | `npm run build` | `bun run build` |
| Iniciar producción | `npm start` | `bun start` |
| Verificar código (linter) | `npm run lint` | `bun run lint` |

---

## 💡 ¿Cuál elegir?

### Usa **NPM** si:
- ✅ Es el administrador de paquetes más común y establecido
- ✅ Ya lo tienes instalado en tu sistema
- ✅ Prefieres usar herramientas estándar de la industria
- ✅ Necesitas máxima compatibilidad con otros proyectos
- ✅ La velocidad de instalación no es crítica

### Usa **Bun** si:
- ✅ Quieres instalaciones de dependencias mucho más rápidas (hasta 20x)
- ✅ Prefieres un solo binario para todo (package manager + runtime + test runner)
- ✅ Tienes proyectos con muchas dependencias
- ✅ La velocidad es importante para ti
- ✅ Estás abierto a probar tecnologías más nuevas

---

## 📦 Instalación de los gestores

### Instalar NPM
```bash
# NPM viene instalado con Node.js
# Descarga Node.js desde: https://nodejs.org/

# Verificar instalación
npm --version
node --version
```

### Instalar Bun
```bash
# En Linux/macOS
curl -fsSL https://bun.sh/install | bash

# En Windows (usando PowerShell)
irm bun.sh/install.ps1 | iex

# Verificar instalación
bun --version
```

---

## 🔧 Diferencias importantes

### Instalación de dependencias
- **NPM**: Usa `node_modules/`, puede ser más lento
- **Bun**: Usa `node_modules/` pero mucho más rápido, tiene caché inteligente

### Ejecución de scripts
- **NPM**: `npm run <script>` o `npm run <script> -- --flag`
- **Bun**: `bun run <script>` o `bun run <script> -- --flag`

### Ejecución de binarios locales
- **NPM**: `npx <comando>` o `npm run <script>` (agrega a PATH)
- **Bun**: `bunx <comando>` o `bun run <script>` (agrega a PATH)

### Lock files
- **NPM**: `package-lock.json`
- **Bun**: `bun.lockb` (binario, más rápido de leer)
- **Ambos**: El proyecto incluye ambos para máxima compatibilidad

---

## 🎯 Comandos equivalentes para este proyecto

### Para clonar y configurar con NPM:
```bash
git clone https://github.com/rlarquing/sxp-kanban.git
cd sxp-kanban
npm install
cp .env.example .env
# Editar .env
npx prisma db push
npm run dev
```

### Para clonar y configurar con Bun:
```bash
git clone https://github.com/rlarquing/sxp-kanban.git
cd sxp-kanban
bun install
cp .env.example .env
# Editar .env
bun run db:push
bun run dev
```

---

## 🔄 Cambiar entre NPM y Bun

### De NPM a Bun:
```bash
# Elimina node_modules y lock files de NPM
rm -rf node_modules package-lock.json

# Instala con Bun
bun install
```

### De Bun a NPM:
```bash
# Elimina node_modules y lock files de Bun
rm -rf node_modules bun.lockb

# Instala con NPM
npm install
```

---

## 🐛 Solución de problemas comunes

### "command not found: npx"
```bash
# Actualiza NPM
npm install -g npm@latest
```

### "bun: command not found"
```bash
# Reinstala Bun
curl -fsSL https://bun.sh/install | bash
# O en PowerShell (Windows)
irm bun.sh/install.ps1 | iex
```

### Problemas con permisos en macOS/Linux
```bash
# Corrige permisos de node_modules
sudo chown -R $(whoami) ~/.npm
# Para Bun
sudo chown -R $(whoami) ~/.bun
```

### Error de módulos faltantes
```bash
# Con NPM
npm install

# Con Bun
bun install
```

---

## 📚 Recursos

- **NPM**: https://docs.npmjs.com/
- **Bun**: https://bun.sh/docs
- **Node.js**: https://nodejs.org/docs/
- **Prisma**: https://www.prisma.io/docs/

---

## ✅ Recomendación

Para la mayoría de usuarios, **recomendamos usar NPM** porque:
- Es el estándar de la industria
- Viene preinstalado con Node.js
- Tiene mejor documentación
- Mayor compatibilidad con herramientas

Si ya tienes NPM instalado, úsalo sin preocupaciones. El proyecto funciona perfectamente con ambos gestores.

---

**¿Dudas?** Revisa el README.md o abre un issue en el repositorio.
