from rest_framework import generics, permissions, filters
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User

from .models import Task
from .serializers import TaskSerializer, RegisterSerializer


# ─── AUTH ────────────────────────────────────────────────────────────

class RegisterView(generics.CreateAPIView):
    """
    POST /api/auth/register/
    Créer un compte. Pas besoin d'être connecté.
    """
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


# ─── TASKS ───────────────────────────────────────────────────────────

class TaskListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/tasks/      → liste des tâches du user connecté
    POST /api/tasks/      → créer une tâche
    """
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["title", "description"]
    ordering_fields = ["created_at", "status"]

    def get_queryset(self):
        # Chaque user ne voit QUE ses propres tâches
        qs = Task.objects.filter(user=self.request.user)

        # Filtrer par statut via ?status=todo
        status_param = self.request.query_params.get("status")
        if status_param:
            qs = qs.filter(status=status_param)

        return qs

    def perform_create(self, serializer):
        # On associe automatiquement la tâche au user connecté
        serializer.save(user=self.request.user)


class TaskDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET    /api/tasks/<id>/   → détail d'une tâche
    PUT    /api/tasks/<id>/   → modifier complètement
    PATCH  /api/tasks/<id>/   → modifier partiellement (ex: juste le statut)
    DELETE /api/tasks/<id>/   → supprimer
    """
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Un user ne peut accéder qu'à SES tâches — pas aux autres
        return Task.objects.filter(user=self.request.user)


class TaskStatsView(APIView):
    """
    GET /api/tasks/stats/
    Retourne un résumé rapide des tâches du user.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        tasks = Task.objects.filter(user=request.user)
        return Response({
            "total": tasks.count(),
            "todo": tasks.filter(status="todo").count(),
            "in_progress": tasks.filter(status="in_progress").count(),
            "done": tasks.filter(status="done").count(),
        })