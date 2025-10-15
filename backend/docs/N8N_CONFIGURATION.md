# Configuración de n8n para Soft365

## 🔧 Workflows de n8n

### 1. Workflow de Sincronización Trello

```json
{
  "name": "Sincronización Trello",
  "nodes": [
    {
      "name": "Schedule Trigger",
      "type": "n8n-nodes-base.scheduleTrigger",
      "parameters": {
        "rule": {
          "interval": [
            {
              "field": "minutes",
              "value": 15
            }
          ]
        }
      }
    },
    {
      "name": "Trello API",
      "type": "n8n-nodes-base.trello",
      "parameters": {
        "operation": "getAll",
        "resource": "board",
        "boardId": "{{$node[\"Config\"].json[\"trello_board_id\"]}}"
      }
    },
    {
      "name": "Procesar Datos",
      "type": "n8n-nodes-base.function",
      "parameters": {
        "functionCode": "// Procesar datos de Trello\nconst items = $input.all();\nconst processedData = [];\n\nfor (const item of items) {\n  const data = item.json;\n  processedData.push({\n    trello_board_id: data.id,\n    nombre: data.name,\n    descripcion: data.desc,\n    estado: data.closed ? 'completado' : 'activo',\n    fecha_actualizacion: data.dateLastActivity\n  });\n}\n\nreturn processedData.map(item => ({ json: item }));"
      }
    },
    {
      "name": "Enviar a Django API",
      "type": "n8n-nodes-base.httpRequest",
      "parameters": {
        "method": "POST",
        "url": "http://localhost:8000/api/proyectos/sync-trello/",
        "headers": {
          "Content-Type": "application/json",
          "Authorization": "Bearer {{$node[\"Config\"].json[\"jwt_token\"]}}"
        },
        "body": "={{JSON.stringify($json)}}"
      }
    }
  ]
}
```

### 2. Workflow de Monitoreo Git

```json
{
  "name": "Monitoreo Git",
  "nodes": [
    {
      "name": "Schedule Trigger",
      "type": "n8n-nodes-base.scheduleTrigger",
      "parameters": {
        "rule": {
          "interval": [
            {
              "field": "minutes",
              "value": 30
            }
          ]
        }
      }
    },
    {
      "name": "GitHub API",
      "type": "n8n-nodes-base.github",
      "parameters": {
        "operation": "getAll",
        "resource": "commit",
        "repository": "{{$node[\"Config\"].json[\"github_repo\"]}}",
        "owner": "{{$node[\"Config\"].json[\"github_owner\"]}}"
      }
    },
    {
      "name": "Procesar Commits",
      "type": "n8n-nodes-base.function",
      "parameters": {
        "functionCode": "// Procesar commits de Git\nconst items = $input.all();\nconst processedData = [];\n\nfor (const item of items) {\n  const commit = item.json;\n  processedData.push({\n    commit_hash: commit.sha,\n    mensaje: commit.commit.message,\n    fecha_commit: commit.commit.author.date,\n    autor: commit.author.login,\n    lineas_agregadas: commit.stats.additions,\n    lineas_eliminadas: commit.stats.deletions,\n    archivos_modificados: commit.files.length\n  });\n}\n\nreturn processedData.map(item => ({ json: item }));"
      }
    },
    {
      "name": "Enviar a Django API",
      "type": "n8n-nodes-base.httpRequest",
      "parameters": {
        "method": "POST",
        "url": "http://localhost:8000/api/proyectos/sync-git/",
        "headers": {
          "Content-Type": "application/json",
          "Authorization": "Bearer {{$node[\"Config\"].json[\"jwt_token\"]}}"
        },
        "body": "={{JSON.stringify($json)}}"
      }
    }
  ]
}
```

### 3. Workflow de Registro de Horas

```json
{
  "name": "Registro de Horas",
  "nodes": [
    {
      "name": "Webhook Trigger",
      "type": "n8n-nodes-base.webhook",
      "parameters": {
        "path": "hours-webhook",
        "httpMethod": "POST"
      }
    },
    {
      "name": "Validar Datos",
      "type": "n8n-nodes-base.function",
      "parameters": {
        "functionCode": "// Validar datos de horas\nconst data = $input.first().json;\n\n// Validaciones\nif (!data.usuario_id || !data.proyecto_id || !data.horas_trabajadas) {\n  throw new Error('Datos requeridos faltantes');\n}\n\nif (data.horas_trabajadas <= 0 || data.horas_trabajadas > 24) {\n  throw new Error('Horas inválidas');\n}\n\nreturn [{ json: data }];"
      }
    },
    {
      "name": "Enviar a Django API",
      "type": "n8n-nodes-base.httpRequest",
      "parameters": {
        "method": "POST",
        "url": "http://localhost:8000/api/proyectos/registrar-horas/",
        "headers": {
          "Content-Type": "application/json",
          "Authorization": "Bearer {{$node[\"Config\"].json[\"jwt_token\"]}}"
        },
        "body": "={{JSON.stringify($json)}}"
      }
    }
  ]
}
```

## 🔑 Configuración de APIs

### Variables de Entorno para n8n

```bash
# Trello
TRELLO_API_KEY=your_trello_api_key
TRELLO_API_TOKEN=your_trello_api_token
TRELLO_BOARD_ID=your_board_id

# GitHub
GITHUB_TOKEN=your_github_token
GITHUB_OWNER=your_github_username
GITHUB_REPO=your_repository_name

# Django API
DJANGO_API_URL=http://localhost:8000
JWT_TOKEN=your_jwt_token

# API de Horas
HOURS_API_URL=your_hours_api_url
HOURS_API_KEY=your_hours_api_key
```

## 📊 Endpoints de Django API

### 1. Sincronización Trello
```
POST /api/proyectos/sync-trello/
Content-Type: application/json
Authorization: Bearer <jwt_token>

{
  "trello_board_id": "board_id",
  "nombre": "Proyecto Name",
  "descripcion": "Description",
  "estado": "activo",
  "fecha_actualizacion": "2024-01-01T00:00:00Z"
}
```

### 2. Sincronización Git
```
POST /api/proyectos/sync-git/
Content-Type: application/json
Authorization: Bearer <jwt_token>

{
  "commit_hash": "abc123",
  "mensaje": "Commit message",
  "fecha_commit": "2024-01-01T00:00:00Z",
  "autor": "username",
  "lineas_agregadas": 100,
  "lineas_eliminadas": 50,
  "archivos_modificados": 5
}
```

### 3. Registro de Horas
```
POST /api/proyectos/registrar-horas/
Content-Type: application/json
Authorization: Bearer <jwt_token>

{
  "usuario_id": 1,
  "proyecto_id": 1,
  "tarea_id": 1,
  "fecha": "2024-01-01",
  "horas_trabajadas": 8.0,
  "descripcion": "Desarrollo de funcionalidad",
  "es_horas_extra": false
}
```

## 🚀 Instalación y Configuración

### 1. Instalar n8n
```bash
npm install -g n8n
```

### 2. Configurar Variables de Entorno
```bash
export TRELLO_API_KEY="your_key"
export TRELLO_API_TOKEN="your_token"
export GITHUB_TOKEN="your_token"
export DJANGO_API_URL="http://localhost:8000"
```

### 3. Iniciar n8n
```bash
n8n start
```

### 4. Importar Workflows
1. Acceder a http://localhost:5678
2. Ir a "Workflows"
3. Hacer clic en "Import from File"
4. Seleccionar los archivos JSON de los workflows

## 📈 Monitoreo y Logs

### Logs de n8n
```bash
# Ver logs en tiempo real
tail -f ~/.n8n/logs/n8n.log

# Ver logs de errores
grep "ERROR" ~/.n8n/logs/n8n.log
```

### Métricas de Rendimiento
- Tiempo de ejecución de workflows
- Número de ejecuciones exitosas/fallidas
- Uso de memoria y CPU
- Latencia de APIs externas

## 🔧 Troubleshooting

### Problemas Comunes

1. **Error de autenticación con Trello**
   - Verificar API key y token
   - Comprobar permisos del board

2. **Error de autenticación con GitHub**
   - Verificar token de GitHub
   - Comprobar permisos del repositorio

3. **Error de conexión con Django API**
   - Verificar que Django esté ejecutándose
   - Comprobar JWT token
   - Verificar CORS settings

4. **Workflows no se ejecutan**
   - Verificar configuración de schedule
   - Comprobar logs de n8n
   - Verificar que el servicio esté activo
