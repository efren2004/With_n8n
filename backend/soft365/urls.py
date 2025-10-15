"""
URL configuration for soft365 project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

def api_root(request):
    """
    Vista raíz que muestra información sobre la API
    """
    return JsonResponse({
        'message': 'Sistema de Gestión y Control de Personal Soft365 v2',
        'version': '2.0',
        'endpoints': {
            'admin': '/admin/',
            'usuarios': '/api/usuarios/',
            'asistencia': '/api/asistencia/',
            'proyectos': '/api/proyectos/',
            'productividad': '/api/productividad/',
            'reportes': '/api/reportes/',
        },
        'status': 'active'
    })

urlpatterns = [
    path('', api_root, name='api-root'),
    path('admin/', admin.site.urls),
    
    # API endpoints
    path('api/usuarios/', include('apps.usuarios.urls')),
    path('api/asistencia/', include('apps.asistencia.urls')),
    path('api/proyectos/', include('apps.proyectos.urls')),
    path('api/productividad/', include('apps.productividad.urls')),
    path('api/reportes/', include('apps.reportes.urls')),
]
