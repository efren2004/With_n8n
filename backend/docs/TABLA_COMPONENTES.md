# Tabla de Componentes del Sistema Soft365 v2

## 📊 Componentes y Requerimientos Funcionales

| Componente | Funcionalidad | Requerimientos Funcionales | Prioridad | Descripción |
|------------|---------------|----------------------------|-----------|-------------|
| **Módulo de Usuarios** | Gestión de empleados y autenticación | RF-001: Registro de usuarios<br>RF-002: Autenticación y autorización<br>RF-003: Perfiles de empleados | Alta | Maneja la información de empleados, roles y permisos del sistema |
| **Módulo de Integración Trello** | Recopilación de datos de Trello | RF-004: Sincronización de tareas<br>RF-005: Monitoreo de proyectos<br>RF-006: Tracking de tiempo | Alta | Integra con Trello para obtener métricas de productividad basadas en tareas |
| **Módulo de Integración Git** | Monitoreo de actividad de desarrollo | RF-007: Tracking de commits<br>RF-008: Análisis de código<br>RF-009: Métricas de desarrollo | Alta | Recopila datos de repositorios Git para análisis de productividad |
| **Módulo de Integración Horas** | Gestión de tiempo trabajado | RF-010: Registro de horas<br>RF-011: Cálculo de productividad<br>RF-012: Reportes de tiempo | Alta | Integra con sistema de horas para métricas de tiempo trabajado |
| **Módulo de Dashboard** | Visualización de métricas | RF-013: Dashboard principal<br>RF-014: Gráficos de productividad<br>RF-015: Métricas en tiempo real | Alta | Interfaz principal para visualizar todas las métricas del sistema |
| **Módulo de Reportes** | Generación de reportes | RF-016: Reportes de productividad<br>RF-017: Exportación de datos<br>RF-018: Reportes programados | Media | Genera reportes detallados de productividad y rendimiento |
| **Módulo de Configuración** | Configuración del sistema | RF-019: Configuración de APIs<br>RF-020: Parámetros del sistema<br>RF-021: Gestión de integraciones | Media | Permite configurar las integraciones y parámetros del sistema |
| **Módulo de Notificaciones** | Sistema de alertas | RF-022: Notificaciones de métricas<br>RF-023: Alertas de productividad<br>RF-024: Recordatorios | Baja | Envía notificaciones y alertas basadas en métricas |

## 🔄 Flujo de Integración con n8n

### Workflow 1: Sincronización Trello
```
Trello API → n8n Webhook → Procesamiento → Django API → Base de Datos
```

### Workflow 2: Monitoreo Git
```
Git API → n8n Schedule → Análisis de commits → Django API → Base de Datos
```

### Workflow 3: Registro de Horas
```
API de Horas → n8n Real-time → Validación → Django API → Base de Datos
```

## 📈 Métricas por Componente

### Módulo Trello
- Tareas completadas por día/semana
- Tiempo estimado vs tiempo real
- Estado de proyectos
- Distribución de tareas por empleado

### Módulo Git
- Commits por desarrollador
- Líneas de código agregadas/eliminadas
- Frecuencia de commits
- Análisis de branches

### Módulo Horas
- Horas trabajadas por proyecto
- Productividad por hora
- Tiempo extra trabajado
- Distribución de tiempo por actividad

## 🎯 Objetivos de Productividad

1. **Métricas de Eficiencia**
   - Tareas completadas vs estimadas
   - Tiempo de respuesta en tareas
   - Calidad del código (commits)

2. **Análisis de Tendencias**
   - Productividad semanal/mensual
   - Patrones de trabajo
   - Identificación de cuellos de botella

3. **Reportes Ejecutivos**
   - Resumen de productividad por equipo
   - Comparativas históricas
   - Proyecciones de rendimiento
