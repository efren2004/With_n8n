from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone

class Usuario(AbstractUser):
    """
    Modelo de usuario extendido para el sistema Soft365
    """
    email = models.EmailField(unique=True)
    telefono = models.CharField(max_length=20, blank=True, null=True)
    departamento = models.CharField(max_length=100, blank=True, null=True)
    cargo = models.CharField(max_length=100, blank=True, null=True)
    fecha_ingreso = models.DateField(default=timezone.now)
    activo = models.BooleanField(default=True)
    
    # Configuraciones de integración
    trello_username = models.CharField(max_length=100, blank=True, null=True)
    git_username = models.CharField(max_length=100, blank=True, null=True)
    horas_username = models.CharField(max_length=100, blank=True, null=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'usuarios'
        verbose_name = 'Usuario'
        verbose_name_plural = 'Usuarios'
    
    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.username})"

class PerfilProductividad(models.Model):
    """
    Perfil de productividad del usuario
    """
    usuario = models.OneToOneField(Usuario, on_delete=models.CASCADE, related_name='perfil_productividad')
    
    # Métricas de Trello
    tareas_completadas_total = models.IntegerField(default=0)
    tareas_pendientes = models.IntegerField(default=0)
    tiempo_estimado_total = models.FloatField(default=0.0)
    tiempo_real_total = models.FloatField(default=0.0)
    
    # Métricas de Git
    commits_total = models.IntegerField(default=0)
    commits_ultima_semana = models.IntegerField(default=0)
    lineas_codigo_agregadas = models.IntegerField(default=0)
    lineas_codigo_eliminadas = models.IntegerField(default=0)
    
    # Métricas de Horas
    horas_trabajadas_total = models.FloatField(default=0.0)
    horas_ultima_semana = models.FloatField(default=0.0)
    horas_extra = models.FloatField(default=0.0)
    
    # Puntuación de productividad
    puntuacion_productividad = models.FloatField(default=0.0)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'perfiles_productividad'
        verbose_name = 'Perfil de Productividad'
        verbose_name_plural = 'Perfiles de Productividad'
    
    def __str__(self):
        return f"Perfil de {self.usuario.username}"
