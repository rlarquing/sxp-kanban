# 📤 Instrucciones para Subir a GitHub

El código está listo para subir a GitHub. Sigue estos pasos:

## 🚀 Método 1: Usando la interfaz web de GitHub (Recomendado)

### Paso 1: Crear el repositorio en GitHub
1. Ve a [github.com/new](https://github.com/new)
2. Inicia sesión con tu cuenta
3. Configura el repositorio:
   - **Repository name**: `sxp-kanban` (o el nombre que prefieras)
   - **Description**: `Tablero Kanban XP con IA para gestión de proyectos personales`
   - **Visibility**: Private (para uso personal) o Public (si quieres compartirlo)
   - **⚠️ NO marques** "Initialize this repository with a README"
   - **⚠️ NO marques** "Add .gitignore"
   - **⚠️ NO marques** "Choose a license"
4. Clic en **"Create repository"**

### Paso 2: Subir el código
Después de crear el repositorio, GitHub te mostrará unas instrucciones. Copia y ejecuta estos comandos en tu terminal:

```bash
# Agregar el repositorio remoto (reemplaza TU_USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/sxp-kanban.git

# Cambiar el nombre de la rama a main (opcional pero recomendado)
git branch -M main

# Subir el código
git push -u origin main
```

### Paso 3: Verificar
1. Ve a tu repositorio en GitHub
2. Verifica que todos los archivos están ahí
3. ¡Listo! Ya tienes tu código en GitHub 🎉

---

## 🔐 Método 2: Usando GitHub CLI (Si tienes gh instalado)

```bash
# Crear repositorio privado y subir
gh repo create sxp-kanban --private --source=. --remote=origin --push

# O para un repositorio público
gh repo create sxp-kanban --public --source=. --remote=origin --push
```

---

## 📋 Archivos incluidos en el repositorio

✅ Código fuente (`src/`)
✅ Configuración de Next.js (`next.config.ts`, `tsconfig.json`)
✅ Configuración de Tailwind (`tailwind.config.ts`)
✅ Esquema de base de datos Prisma (`prisma/schema.prisma`)
✅ API routes (`src/app/api/`)
✅ Componentes UI (`src/components/ui/`)
✅ Página principal (`src/app/page.tsx`)
✅ README.md actualizado con documentación completa
✅ .gitignore configurado (excluye node_modules, .env, etc.)

---

## ⚠️ Archivos NO incluidos (por seguridad)

❌ `.env` - Variables de entorno (incluye API keys)
❌ `node_modules/` - Dependencias instaladas
❌ `.next/` - Build de Next.js
❌ `dev.log` - Logs del servidor
❌ `db/*.db` - Archivos de base de datos con datos locales

---

## 🔄 Para clonar el repositorio en otra máquina

### Opción A: Usando NPM (Recomendado)

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/sxp-kanban.git

# Entrar al directorio
cd sxp-kanban

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores

# Configurar base de datos
npx prisma db push

# Iniciar servidor
npm run dev
```

### Opción B: Usando Bun

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/sxp-kanban.git

# Entrar al directorio
cd sxp-kanban

# Instalar dependencias
bun install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores

# Configurar base de datos
bun run db:push

# Iniciar servidor
bun run dev
```

---

## 💡 Notas importantes

1. **API Keys**: El archivo `.env` no se sube por seguridad. Necesitarás crear un archivo `.env` en la máquina donde clones el repositorio.

2. **Base de datos**: El archivo de base de datos `db/custom.db` contiene tus datos locales. Se excluye del repositorio. Cada instalación tendrá su propia base de datos.

3. **Dependencias**: Las dependencias (`node_modules`) no se suben. Se instalan automáticamente al ejecutar `npm install` o `bun install`.

4. **Historial de commits**: El repositorio tiene 3 commits:
   - Initial commit
   - pack
   - docs: actualizar README con descripción de SXP Kanban

---

## 🎨 Personalización

Después de subir a GitHub, puedes:
- Añadir una descripción más detallada en el repositorio
- Añadir topics/tags (ej: nextjs, kanban, xp, agile, ai)
- Crear un LICENSE
- Configurar GitHub Actions para CI/CD
- Añadir collaborators si trabajas en equipo

---

## ✅ Checklist antes de subir

- [x] Código fuente completo
- [x] README.md actualizado
- [x] .gitignore configurado
- [x] Commit historial limpio
- [x] Sin archivos sensibles (.env)
- [x] Sin node_modules
- [x] Sin archivos de build

¡Todo listo! 🚀
