# Diagrama de Componentes UML - Sistema Soft365 v2

## 🏗️ Arquitectura de Componentes

```mermaid
graph TB
    %% Frontend Layer
    subgraph "Frontend Layer"
        Dashboard[Dashboard Web App]
        Auth[Authentication UI]
        Reports[Reports UI]
    end

    %% API Gateway Layer
    subgraph "API Gateway"
        DjangoAPI[Django REST API]
        AuthService[JWT Authentication]
    end

    %% Business Logic Layer
    subgraph "Business Logic Layer"
        UserModule[Módulo de Usuarios]
        TrelloModule[Módulo Trello]
        GitModule[Módulo Git]
        HoursModule[Módulo Horas]
        ReportModule[Módulo Reportes]
        ConfigModule[Módulo Configuración]
    end

    %% Integration Layer
    subgraph "Integration Layer"
        n8n[n8n Workflow Engine]
        TrelloAPI[Trello API]
        GitAPI[Git API]
        HoursAPI[API de Horas]
    end

    %% Data Layer
    subgraph "Data Layer"
        Database[(Base de Datos)]
        Cache[(Redis Cache)]
    end

    %% External Systems
    subgraph "External Systems"
        Trello[Trello Platform]
        GitHub[GitHub/GitLab]
        TimeSystem[Sistema de Horas]
    end

    %% Connections
    Dashboard --> DjangoAPI
    Auth --> AuthService
    Reports --> DjangoAPI
    
    DjangoAPI --> UserModule
    DjangoAPI --> TrelloModule
    DjangoAPI --> GitModule
    DjangoAPI --> HoursModule
    DjangoAPI --> ReportModule
    DjangoAPI --> ConfigModule
    
    AuthService --> UserModule
    
    TrelloModule --> n8n
    GitModule --> n8n
    HoursModule --> n8n
    
    n8n --> TrelloAPI
    n8n --> GitAPI
    n8n --> HoursAPI
    
    TrelloAPI --> Trello
    GitAPI --> GitHub
    HoursAPI --> TimeSystem
    
    UserModule --> Database
    TrelloModule --> Database
    GitModule --> Database
    HoursModule --> Database
    ReportModule --> Database
    ConfigModule --> Database
    
    DjangoAPI --> Cache
```

## 🔄 Flujo de Datos Principal

```mermaid
sequenceDiagram
    participant U as Usuario
    participant D as Dashboard
    participant API as Django API
    participant N as n8n
    participant T as Trello API
    participant G as Git API
    participant H as Hours API
    participant DB as Base de Datos

    U->>D: Accede al dashboard
    D->>API: Solicita métricas
    API->>DB: Consulta datos existentes
    DB-->>API: Retorna métricas
    API-->>D: Envía datos
    D-->>U: Muestra dashboard

    Note over N: Proceso de sincronización (cada 15-30 min)
    N->>T: Solicita datos de Trello
    T-->>N: Retorna tareas y proyectos
    N->>G: Solicita datos de Git
    G-->>N: Retorna commits y actividad
    N->>H: Solicita datos de horas
    H-->>N: Retorna horas trabajadas
    
    N->>API: Envía datos procesados
    API->>DB: Almacena métricas
```

## 📊 Componentes y Responsabilidades

### Frontend Layer
- **Dashboard Web App**: Interfaz principal para visualizar métricas
- **Authentication UI**: Login y gestión de sesiones
- **Reports UI**: Generación y visualización de reportes

### API Gateway Layer
- **Django REST API**: Punto de entrada para todas las peticiones
- **JWT Authentication**: Manejo de autenticación y autorización

### Business Logic Layer
- **Módulo de Usuarios**: Gestión de empleados y roles
- **Módulo Trello**: Procesamiento de datos de Trello
- **Módulo Git**: Análisis de actividad de desarrollo
- **Módulo Horas**: Gestión de tiempo trabajado
- **Módulo Reportes**: Generación de reportes
- **Módulo Configuración**: Configuración del sistema

### Integration Layer
- **n8n Workflow Engine**: Orquestador de integraciones
- **APIs Externas**: Conectores a sistemas externos

### Data Layer
- **Base de Datos**: Almacenamiento persistente
- **Redis Cache**: Cache para mejorar rendimiento

## 🔗 Relaciones entre Componentes

| Componente Origen | Componente Destino | Tipo de Relación | Descripción |
|-------------------|-------------------|------------------|-------------|
| Dashboard | Django API | HTTP Request | Solicita métricas y datos |
| Django API | UserModule | Function Call | Autenticación y autorización |
| Django API | TrelloModule | Function Call | Procesamiento de datos Trello |
| TrelloModule | n8n | HTTP Webhook | Envía datos procesados |
| n8n | Trello API | HTTP Request | Solicita datos de Trello |
| Todos los Módulos | Base de Datos | SQL Query | Almacenamiento de datos |
| Django API | Redis Cache | Key-Value | Cache de consultas frecuentes |
