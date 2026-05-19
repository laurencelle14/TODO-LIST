from django.urls import path
from .views import (
    RegisterView,
    TaskListCreateView,
    TaskDetailView,
    TaskStatsView,
)

urlpatterns = [
    # Auth
    path("auth/register/", RegisterView.as_view(), name="register"),

    # Tasks CRUD
    path("tasks/", TaskListCreateView.as_view(), name="task-list-create"),
    path("tasks/<int:pk>/", TaskDetailView.as_view(), name="task-detail"),

    # Stats bonus
    path("tasks/stats/", TaskStatsView.as_view(), name="task-stats"),
]