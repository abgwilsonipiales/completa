# 🏛️ Abogado Wilson Ipiales - Sistema Legal Profesional

Sistema web completo y profesional para la gestión legal del Abogado Wilson Alexander Ipiales Guerron, con más de 15 años de experiencia en derecho ecuatoriano.

## ✨ Características Principales

### 🎯 **Sistema de Servicios Legales**
- **Derecho Penal**: Defensa especializada en casos penales
- **Derecho Civil**: Resolución de conflictos civiles y patrimoniales
- **Derecho Comercial**: Asesoría legal empresarial
- **Derecho de Tránsito**: Defensa en infracciones y accidentes
- **Derecho Aduanero**: Representación en trámites aduaneros
- **Derecho Laboral**: Asesoría en relaciones laborales
- **Cobro de Deudas**: Gestión efectiva de recuperación
- **Acciones Constitucionales**: Protección de derechos fundamentales

### 🚀 **Funcionalidades Avanzadas**
- **Sistema de Citas**: Calendario inteligente para agendar consultas
- **Blog Legal**: Contenido especializado y actualizado
- **Planes de Suscripción**: 3 niveles (Básico, Intermedio, Premium)
- **Dashboard Administrativo**: Gestión completa de clientes y casos
- **Sistema de Pagos**: Integración con pasarelas de pago
- **Consultas Legales**: Base de datos de procesos judiciales
- **E-commerce**: Cursos, eBooks y servicios legales
- **Sistema de Usuarios**: Roles y permisos diferenciados

### 💼 **Herramientas Profesionales**
- **Constructor de Sitios**: Editor visual tipo WordPress
- **Gestión de Contenido**: CMS robusto para contenido legal
- **Analytics**: Métricas de rendimiento y conversión
- **CRM Integrado**: Gestión de clientes y casos
- **Sistema de Notificaciones**: Email y WhatsApp automáticos

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express + Prisma
- **Base de Datos**: PostgreSQL + Supabase
- **Autenticación**: Supabase Auth + JWT
- **Estilos**: Tailwind CSS + Heroicons
- **Estado**: React Context + Hooks
- **Rutas**: React Router DOM
- **Deploy**: Cloudflare Workers + Pages

## 📋 Requisitos del Sistema

- **Node.js**: Versión 18.0 o superior
- **npm**: Versión 8.0 o superior
- **Git**: Para clonar el repositorio
- **Navegador**: Chrome, Firefox, Safari, Edge (versiones recientes)

## 🚀 Instalación y Configuración

### 1. **Clonar el Repositorio**
```bash
git clone https://github.com/tu-usuario/abogado-wilson-ipiales.git
cd abogado-wilson-ipiales
```

### 2. **Instalar Dependencias**
```bash
npm install
```

### 3. **Configurar Variables de Entorno**
Crear archivo `.env.local` en la raíz del proyecto:

```env
# Supabase Configuration
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_KEY=tu-clave-anonima-supabase

# Database Configuration
DATABASE_URL="postgresql://usuario:password@localhost:5432/abogado_db"

# JWT Configuration
JWT_SECRET=tu-clave-secreta-jwt-super-segura

# Cloudflare Configuration
CLOUDFLARE_ACCOUNT_ID=tu-account-id
CLOUDFLARE_API_TOKEN=tu-api-token

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Notion Integration (Opcional)
NOTION_API_KEY=tu-notion-api-key
NOTION_DATABASE_ID=tu-notion-database-id
```

### 4. **Configurar Base de Datos**
```bash
# Generar cliente Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma migrate dev

# Poblar base de datos con datos iniciales
npx prisma db seed
```

### 5. **Iniciar Aplicación**
```bash
# Modo desarrollo
npm run dev

# Modo producción
npm run build
npm run preview
```

## 🌐 Acceso a la Aplicación

- **URL Local**: http://localhost:3000
- **Dashboard Admin**: http://localhost:3000/dashboard/admin
- **Dashboard Cliente**: http://localhost:3000/dashboard/client

## 👥 Roles de Usuario

### **Administrador**
- Gestión completa de servicios y productos
- Administración de usuarios y clientes
- Análisis y reportes del sistema
- Configuración de planes y precios
- Gestión de citas y consultas

### **Cliente**
- Acceso a servicios según plan contratado
- Agendar consultas legales
- Acceso a cursos y eBooks
- Historial de consultas y pagos
- Perfil personal actualizable

### **Visitante**
- Navegación por servicios
- Lectura de blog legal
- Contacto y formularios
- Información de planes

## 📱 Páginas Principales

### **Públicas**
- **Inicio**: Landing page principal con servicios destacados
- **Servicios**: Catálogo completo de servicios legales
- **Blog**: Artículos especializados en derecho
- **Planes**: Comparación de planes de suscripción
- **Contacto**: Formularios y información de contacto
- **Sobre Nosotros**: Información del abogado y equipo

### **Dashboard**
- **Panel Principal**: Resumen de actividades y métricas
- **Gestión de Citas**: Calendario y programación
- **Clientes**: Base de datos de clientes
- **Casos**: Seguimiento de casos legales
- **Documentos**: Biblioteca de documentos legales
- **Configuración**: Ajustes del perfil y sistema

## 🔧 Configuración Avanzada

### **Personalización de Estilos**
```bash
# Editar configuración de Tailwind
nano tailwind.config.js

# Compilar CSS personalizado
npm run build:css
```

### **Configuración de Base de Datos**
```bash
# Acceder a Prisma Studio
npx prisma studio

# Verificar estado de la base de datos
npx prisma db pull

# Generar nueva migración
npx prisma migrate dev --name nombre_migracion
```

### **Configuración de Supabase**
1. Crear proyecto en [supabase.com](https://supabase.com)
2. Configurar autenticación y políticas RLS
3. Crear tablas según schema de Prisma
4. Configurar webhooks para notificaciones

## 📊 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Dashboard/      # Componentes del dashboard
│   ├── Forms/          # Formularios del sistema
│   └── UI/            # Componentes de interfaz
├── pages/              # Páginas de la aplicación
│   ├── Dashboard/      # Páginas del dashboard
│   └── Public/         # Páginas públicas
├── context/            # Contextos de React
├── hooks/              # Hooks personalizados
├── services/           # Servicios y APIs
├── types/              # Tipos TypeScript
├── utils/              # Utilidades y helpers
└── styles/             # Estilos globales
```

## 🚀 Despliegue

### **Despliegue en Cloudflare**
```bash
# Instalar Wrangler CLI
npm install -g wrangler

# Configurar proyecto
wrangler login
wrangler config

# Desplegar
wrangler publish
```

### **Despliegue en Vercel**
```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel --prod
```

### **Despliegue en Netlify**
```bash
# Construir proyecto
npm run build

# Desplegar carpeta dist/
# Arrastrar a Netlify o usar CLI
```

## 🔒 Seguridad

- **Autenticación JWT** con refresh tokens
- **Políticas RLS** en Supabase
- **Validación de entrada** con Zod
- **CORS configurado** para producción
- **Rate limiting** en APIs
- **Encriptación** de datos sensibles

## 📈 Monitoreo y Analytics

- **Logs de aplicación** con Winston
- **Métricas de rendimiento** con Vite
- **Error tracking** con Sentry (opcional)
- **Analytics de usuario** con Google Analytics
- **Monitoreo de base de datos** con Prisma

## 🧪 Testing

```bash
# Ejecutar tests unitarios
npm run test

# Ejecutar tests de integración
npm run test:integration

# Ejecutar tests E2E
npm run test:e2e

# Coverage report
npm run test:coverage
```

## 📚 Documentación Adicional

- **API Reference**: `/docs/api.md`
- **Guía de Usuario**: `/docs/user-guide.md`
- **Manual de Administrador**: `/docs/admin-manual.md`
- **Troubleshooting**: `/docs/troubleshooting.md`

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama para feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 Soporte

- **Email**: alexip2@hotmail.com
- **WhatsApp**: +593 988 835 269
- **Oficina**: Juan José Flores 4-73 y Vicente Rocafuerte, Ibarra, Ecuador
- **Horarios**: Lunes a Viernes 8:00 AM - 6:00 PM

## 🙏 Agradecimientos

- **Supabase** por la infraestructura backend
- **Vercel/Cloudflare** por el hosting
- **Tailwind CSS** por el sistema de diseño
- **React Team** por el framework frontend
- **Comunidad Open Source** por las librerías utilizadas

---

**Desarrollado con ❤️ para el Abogado Wilson Alexander Ipiales Guerron**

*Sistema legal profesional para defender sus derechos y proteger sus intereses*
"# completa" 
