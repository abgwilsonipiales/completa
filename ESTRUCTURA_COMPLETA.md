# 🏛️ ESTRUCTURA COMPLETA - PLATAFORMA LEGAL WILSON IPIALES

## 📋 MAPEO GENERAL DEL SISTEMA

### 🌐 **RUTAS PÚBLICAS** (Visitantes - Sin autenticación)
```
PÁGINAS PRINCIPALES
├── /                          → HomePage (Inicio)
├── /sobre-nosotros           → AboutPage (Acerca de)
├── /contacto                 → Contact (Contacto)
├── /politicas-privacidad     → PrivacyPolicy
├── /terminos-condiciones     → TerminosCondiciones  
├── /seguridad               → Seguridad

SERVICIOS LEGALES
├── /servicios               → Services (Catálogo general)
├── /servicios/penal         → PenalServicePage (Derecho Penal)
├── /servicios/civil         → CivilServicePage (Derecho Civil)
├── /servicios/transito      → TransitoServicePage (Derecho Tránsito)

CONTENIDO Y COMUNIDAD
├── /blog                    → BlogPage (Blog principal)
├── /blog/:id               → BlogArticle (Artículo específico)
├── /foro                   → ForumPage (Foro legal)
├── /foro/post/:id         → BlogArticle (Post del foro)

PRODUCTOS DIGITALES
├── /ebooks                 → EbookStore (Tienda de ebooks)
├── /cursos                 → CourseCatalog (Catálogo de cursos)
├── /cursos/:slug          → CourseDetail (Detalle del curso)

CONSULTAS PÚBLICAS
├── /consulta-ia           → AIConsultationSystem (Consulta IA)
├── /consulta-rapida       → QuickConsultationPage (Consulta rápida)
├── /calendario            → CalendarPage (Calendario público)
├── /agendar-cita         → AppointmentScheduler (Agendar cita)

PAGOS Y CHECKOUT  
├── /payment              → PaymentSystem (Sistema de pagos)
├── /checkout             → CheckoutPage (Finalizar compra)
├── /payment/success      → ThankYouPage (Pago exitoso)
├── /payment/failed       → ThankYouPage (Pago fallido)
```

### 🔐 **RUTAS DE AUTENTICACIÓN** (Solo visitantes)
```
├── /login                → Login
├── /register            → Register  
├── /forgot-password     → ForgotPassword
├── /auth/callback       → AuthCallback
```

### 👤 **DASHBOARD CLIENTE** (Requiere autenticación de cliente)
```
PANEL PRINCIPAL
├── /dashboard                    → ClientDashboard (Panel principal)
├── /dashboard/perfil            → UserProfile (Perfil de usuario)

SERVICIOS Y CONSULTAS
├── /dashboard/citas             → DashboardHome (Mis citas)
├── /dashboard/consultas         → DashboardLayout (Mis consultas)

PRODUCTOS Y COMPRAS
├── /dashboard/mis-cursos        → UserCourses (Mis cursos)
├── /dashboard/mis-ebooks        → PurchaseHistory (Mis ebooks)

GAMIFICACIÓN Y REFERIDOS
├── /dashboard/tokens            → DashboardPage (Sistema tokens)
├── /dashboard/referidos         → DashboardHome (Programa referidos)
```

### 👨‍💼 **DASHBOARD ADMINISTRADOR** (Requiere rol admin)
```
PANEL ADMINISTRATIVO
├── /admin                       → AdminDashboard (Panel principal)
├── /admin/usuarios             → DataExporter (Gestión usuarios)
├── /admin/productos            → AdminDashboard (Productos)
├── /admin/cursos               → AdminDashboard (Gestión cursos)
├── /admin/blog                 → AdminDashboard (Gestión blog)
├── /admin/citas                → AdminDashboard (Gestión citas)
├── /admin/afiliados            → AdminDashboard (Gestión afiliados)
├── /admin/configuracion        → AdminDashboard (Configuración)
├── /admin/analiticas           → AdminDashboard (Analytics)
```

### 🤝 **SISTEMA DE AFILIADOS**
```
├── /afiliados/registro         → AffiliateRegister (Registro afiliado)
├── /afiliados/dashboard        → AffiliateOverview (Panel afiliado)
```

### ❌ **PÁGINAS DE ERROR**
```
├── /unauthorized               → UnauthorizedPage (No autorizado)
├── /server-error              → ServerErrorPage (Error servidor)
├── /404                       → NotFoundPage (No encontrado)
├── /*                         → NotFoundPage (Catch-all 404)
```

### 🔄 **REDIRECCIONES LEGACY**
```
├── /cliente                   → Redirect to /dashboard
├── /admin-dashboard           → Redirect to /admin
├── /user                      → Redirect to /dashboard
```

---

## 🎯 TIPOS DE SERVICIOS ORGANIZADOS

### 📞 **CONSULTAS** (Sin duplicación)
1. **Consulta IA** (`/consulta-ia`) - Chatbot inteligente 24/7
2. **Consulta Rápida** (`/consulta-rapida`) - Consulta express humana  
3. **Agendar Cita** (`/agendar-cita`) - Cita presencial/virtual formal

### ⚖️ **SERVICIOS LEGALES ESPECIALIZADOS**
1. **Derecho Penal** (`/servicios/penal`) - Defensa criminal
2. **Derecho Civil** (`/servicios/civil`) - Asuntos civiles
3. **Derecho de Tránsito** (`/servicios/transito`) - Multas y accidentes

### 🛒 **PRODUCTOS DIGITALES**
1. **Ebooks** (`/ebooks`) - Libros digitales legales
2. **Cursos** (`/cursos`) - Formación legal online

### 💬 **CONTENIDO COMUNITARIO**
1. **Blog** (`/blog`) - Artículos profesionales
2. **Foro** (`/foro`) - Comunidad legal

---

## 🔑 ROLES Y PERMISOS

### 👥 **TIPOS DE USUARIO**
- **Visitante**: Sin autenticación - Acceso público
- **Cliente**: Autenticado - Dashboard personal + servicios
- **Afiliado**: Rol especial - Panel de referidos  
- **Admin**: Administrador - Control total

### 🛡️ **MIDDLEWARE DE SEGURIDAD**
- `VisitorOnlyRoute`: Solo visitantes (auth pages)
- `ClientRoute`: Solo clientes autenticados
- `AdminRoute`: Solo administradores
- `ProtectedRoute`: Roles específicos personalizables

---

## 🎨 COMPONENTES BASE REUTILIZABLES

### 🧩 **LAYOUT COMPONENTS**
- `Navbar`: Navegación principal responsive
- `Footer`: Pie de página con enlaces  
- `LoadingSpinner`: Indicador de carga
- `HelmetWrapper`: SEO optimizado

### 📱 **UI COMPONENTS**
- `NotFoundPage`: Página 404 personalizada
- `UnauthorizedPage`: Sin permisos
- `ServerErrorPage`: Error de servidor

### 🔔 **SISTEMA DE NOTIFICACIONES**
- Toast notifications con `react-hot-toast`
- Configuración global de estilos
- Success/Error states personalizados

---

## 🚀 TECNOLOGÍAS INTEGRADAS

### ⚛️ **FRONTEND STACK**
- React 18 + Vite
- React Router 6 (routing)
- Tailwind CSS (styling)
- Framer Motion (animations)
- React Hook Form (formularios)

### 🔧 **STATE MANAGEMENT**
- `AuthContext`: Autenticación y usuarios
- `CartContext`: Carrito de compras  
- `ThemeContext`: Temas y styling
- `ModuleContext`: Módulos del sistema

### 🔌 **INTEGRACIONES EXTERNAS**
- Supabase (Base de datos)
- Sentry (Error monitoring) 
- APIs: N8N, OpenRouter, Notion
- Cloudflare Workers (Deploy)

---

## ✅ SISTEMA COMPLETO Y FUNCIONAL

### 🎯 **FLUJO DE USUARIO VISITANTE**
1. Llega a `/` (HomePage)
2. Explora `/servicios` → Especialidad específica
3. Usa `/consulta-rapida` para consulta inmediata  
4. O `/consulta-ia` para asistencia 24/7
5. Registra cuenta `/register` para servicios premium

### 🎯 **FLUJO DE USUARIO CLIENTE**  
1. Login `/login` → Acceso al `/dashboard`
2. Gestiona `/dashboard/citas` y `/dashboard/consultas`
3. Compra `/cursos` y `/ebooks` desde tienda
4. Accede a contenido en `/dashboard/mis-cursos`
5. Participa en `/foro` y lee `/blog`

### 🎯 **FLUJO DE ADMINISTRADOR**
1. Acceso directo a `/admin` (panel completo)
2. Gestiona usuarios, productos, contenido
3. Analytics y configuración del sistema
4. Control total de la plataforma

---

## 🔗 ENLACES Y NAVEGACIÓN

### 📍 **MENÚ PRINCIPAL** (Navbar)
- Inicio → `/`
- Servicios → `/servicios` (con submenús)  
- Blog → `/blog`
- Foro → `/foro`
- Cursos → `/cursos`
- Contacto → `/contacto`

### ⚡ **ACCESOS RÁPIDOS**
- Consulta IA → `/consulta-ia` (botón destacado)
- Consulta Rápida → `/consulta-rapida` (CTA)
- Login/Register → Header buttons
- Dashboard → Post-login redirect

### 🎯 **CALL-TO-ACTIONS PRINCIPALES**
1. **Consulta Gratuita** → `/consulta-rapida`
2. **Agendar Cita** → `/agendar-cita`  
3. **Explorar Cursos** → `/cursos`
4. **Leer Blog** → `/blog`
5. **Unirse al Foro** → `/foro`

---

**🎉 RESULTADO FINAL: Sistema legal completo, organizado, sin duplicidades, con rutas claras y navegación intuitiva para todos los tipos de usuarios.**
