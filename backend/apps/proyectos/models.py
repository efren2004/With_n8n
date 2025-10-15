from django.db import models
from django.utils import timezone
from apps.usuarios.models import Usuario

class Proyecto(models.Model):
    """
    Modelo para proyectos de Trello
    """
    ESTADOS_CHOICES = [
        ('activo', 'Activo'),
        ('pausado', 'Pausado'),
        ('completado', 'Completado'),
        ('cancelado', 'Cancelado'),
    ]
    
    nombre = models.CharField(max_length=200)
    descripcion = models.TextField(blank=True, null=True)
    trello_board_id = models.CharField(max_length=100, unique=True)
    estado = models.CharField(max_length=20, choices=ESTADOS_CHOICES, default='activo')
    fecha_inicio = models.DateField(default=timezone.now)
    fecha_fin_estimada = models.DateField(blank=True, null=True)
    fecha_fin_real = models.DateField(blank=True, null=True)
    
    # Métricas del proyecto
    tareas_totales = models.IntegerField(default=0)
    tareas_completadas = models.IntegerField(default=0)
    tiempo_estimado_total = models.FloatField(default=0.0)
    tiempo_real_total = models.FloatField(default=0.0)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'proyectos'
        verbose_name = 'Proyecto'
        verbose_name_plural = 'Proyectos'
    
    def __str__(self):
        return self.nombre
    
    @property
    def porcentaje_completado(self):
        if self.tareas_totales == 0:
            return 0
        return (self.tareas_completadas / self.tareas_totales) * 100

class Tarea(models.Model):
    """
    Modelo para tareas de Trello
    """
    ESTADOS_CHOICES = [
        ('pendiente', 'Pendiente'),
        ('en_progreso', 'En Progreso'),
        ('completada', 'Completada'),
        ('cancelada', 'Cancelada'),
    ]
    
    PRIORIDADES_CHOICES = [
        ('baja', 'Baja'),
        ('media', 'Media'),
        ('alta', 'Alta'),
        ('critica', 'Crítica'),
    ]
    
    nombre = models.CharField(max_length=200)
    descripcion = models.TextField(blank=True, null=True)
    trello_card_id = models.CharField(max_length=100, unique=True)
    proyecto = models.ForeignKey(Proyecto, on_delete=models.CASCADE, related_name='tareas')
    asignado_a = models.ForeignKey(Usuario, on_delete=models.SET_NULL, null=True, blank=True, related_name='tareas_asignadas')
    
    estado = models.CharField(max_length=20, choices=ESTADOS_CHOICES, default='pendiente')
    prioridad = models.CharField(max_length=20, choices=PRIORIDADES_CHOICES, default='media')
    
    fecha_creacion = models.DateTimeField(default=timezone.now)
    fecha_vencimiento = models.DateTimeField(blank=True, null=True)
    fecha_completado = models.DateTimeField(blank=True, null=True)
    
    tiempo_estimado = models.FloatField(default=0.0)  # en horas
    tiempo_real = models.FloatField(default=0.0)      # en horas
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'tareas'
        verbose_name = 'Tarea'
        verbose_name_plural = 'Tareas'
    
    def __str__(self):
        return f"{self.nombre} - {self.proyecto.nombre}"

class ActividadGit(models.Model):
    """
    Modelo para actividades de Git
    """
    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name='actividades_git')
    proyecto = models.ForeignKey(Proyecto, on_delete=models.CASCADE, related_name='actividades_git')
    
    commit_hash = models.CharField(max_length=40, unique=True)
    mensaje = models.TextField()
    fecha_commit = models.DateTimeField()
    
    # Métricas del commit
    lineas_agregadas = models.IntegerField(default=0)
    lineas_eliminadas = models.IntegerField(default=0)
    archivos_modificados = models.IntegerField(default=0)
    
    branch = models.CharField(max_length=100)
    repository_url = models.URLField()
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'actividades_git'
        verbose_name = 'Actividad Git'
        verbose_name_plural = 'Actividades Git'
        ordering = ['-fecha_commit']
    
    def __str__(self):
        return f"{self.usuario.username} - {self.commit_hash[:8]}"

class RegistroHoras(models.Model):
    """
    Modelo para registro de horas trabajadas
    """
    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name='registros_horas')
    proyecto = models.ForeignKey(Proyecto, on_delete=models.CASCADE, related_name='registros_horas')
    tarea = models.ForeignKey(Tarea, on_delete=models.SET_NULL, null=True, blank=True, related_name='registros_horas')
    
    fecha = models.DateField()
    horas_trabajadas = models.FloatField()
    descripcion = models.TextField(blank=True, null=True)
    
    # Tipo de horas
    es_horas_extra = models.BooleanField(default=False)
    es_horas_fin_semana = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'registros_horas'
        verbose_name = 'Registro de Horas'
        verbose_name_plural = 'Registros de Horas'
        unique_together = ['usuario', 'proyecto', 'fecha']
    
    def __str__(self):
        return f"{self.usuario.username} - {self.fecha} - {self.horas_trabajadas}h"
