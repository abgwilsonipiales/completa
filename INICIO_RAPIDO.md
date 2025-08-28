# 🚀 INICIO RÁPIDO - Sistema Legal Abogado Wilson Ipiales

## ⚡ Inicio en 5 Minutos

### 1. **Descargar e Instalar Node.js**
- Ve a [nodejs.org](https://nodejs.org)
- Descarga la versión LTS (20.x.x)
- Instala con opciones por defecto
- Reinicia PowerShell/CMD

### 2. **Clonar el Proyecto**
```bash
git clone https://github.com/tu-usuario/abogado-wilson-ipiales.git
cd abogado-wilson-ipiales
```

### 3. **Instalar Dependencias**
```bash
npm install
```

### 4. **Configurar Variables de Entorno**
```bash
# Copiar archivo de ejemplo
copy env.example .env.local

# Editar .env.local con tus valores
notepad .env.local
```

### 5. **Iniciar la Aplicación**
```bash
npm run dev
```

### 6. **Abrir en el Navegador**
- **URL Principal**: http://localhost:3000
- **Dashboard Admin**: http://localhost:3000/dashboard/admin
- **Dashboard Cliente**: http://localhost:3000/dashboard/client

---

## 🔧 Configuración Mínima Requerida

### **Variables Esenciales (.env.local)**
```env
# Solo estas variables son necesarias para empezar
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_KEY=tu-clave-anonima-supabase
JWT_SECRET=mi-clave-secreta-super-segura-2025
CORS_ORIGIN=http://localhost:3000
```

### **Configuración de Supabase**
1. Ve a [supabase.com](https://supabase.com)
2. Crea un proyecto nuevo
3. Copia la URL y clave anónima
4. Pega en tu archivo .env.local

---

## 🎯 Funcionalidades Disponibles Inmediatamente

### ✅ **Sin Configuración Adicional**
- Página de inicio completa
- Catálogo de servicios legales
- Blog legal funcional
- Sistema de contacto
- Página de planes
- Sistema de citas
- Página 404 personalizada

### 🔄 **Requieren Configuración**
- Autenticación de usuarios
- Base de datos de clientes
- Sistema de pagos
- Notificaciones por email
- Dashboard administrativo

---

## 🚨 Solución de Problemas Comunes

### **Error: "npm no se reconoce"**
```bash
# Reinicia PowerShell después de instalar Node.js
# O ejecuta en CMD en lugar de PowerShell
```

### **Error: "Cannot find module"**
```bash
# Reinstala dependencias
rm -rf node_modules package-lock.json
npm install
```

### **Error: "Port 3000 already in use"**
```bash
# Cambia el puerto en .env.local
PORT=3001
```

### **Error: "Supabase connection failed"**
```bash
# Verifica que las credenciales sean correctas
# Asegúrate de que el proyecto esté activo en Supabase
```

---

## 📱 Uso Rápido de la Aplicación

### **Como Visitante**
1. Navega por los servicios legales
2. Lee artículos del blog
3. Contacta al abogado
4. Revisa planes de suscripción

### **Como Cliente**
1. Regístrate en la aplicación
2. Inicia sesión
3. Agenda una consulta
4. Accede a tu dashboard

### **Como Administrador**
1. Accede a `/dashboard/admin`
2. Gestiona clientes y casos
3. Administra servicios
4. Revisa métricas del sistema

---

## 🔐 Credenciales de Prueba

### **Usuario Admin de Prueba**
```
Email: admin@abogadowilson.com
Password: admin123
```

### **Usuario Cliente de Prueba**
```
Email: cliente@ejemplo.com
Password: cliente123
```

---

## 📞 Soporte Técnico

### **Contacto Directo**
- **WhatsApp**: +593 988 835 269
- **Email**: alexip2@hotmail.com
- **Horario**: Lunes a Viernes 8:00 AM - 6:00 PM

### **Documentación Completa**
- **README Principal**: [README.md](./README.md)
- **API Reference**: `/docs/api.md`
- **Manual de Usuario**: `/docs/user-guide.md`

---

## 🎉 ¡Listo!

Tu sistema legal profesional está funcionando. Ahora puedes:

1. **Personalizar** el contenido para el Abogado Wilson Ipiales
2. **Configurar** la base de datos con casos reales
3. **Integrar** sistemas de pago
4. **Desplegar** en producción
5. **Capacitar** al equipo en el uso del sistema

---

## 💡 Próximos Pasos Recomendados

1. **Configurar Supabase** completamente
2. **Personalizar** colores y branding
3. **Agregar** contenido real del abogado
4. **Configurar** sistema de pagos
5. **Probar** todas las funcionalidades
6. **Desplegar** en un hosting profesional

---

**¿Necesitas ayuda? ¡No dudes en contactarnos!** 🚀
