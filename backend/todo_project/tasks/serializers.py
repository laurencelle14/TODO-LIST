from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Task


# ─── Serializer Register ────────────────────────────────
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ["id", "username", "email", "password"]

    def create(self, validated_data):
        # create_user gère le hash du mot de passe automatiquement
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data.get("email", ""),
            password=validated_data["password"],
        )
        return user


# ─── Serializer Task ────────────────────────────────────
class TaskSerializer(serializers.ModelSerializer):
    # user en lecture seule — on le set automatiquement via la view
    user = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Task
        fields = ["id", "user", "title", "description", "status", "created_at", "updated_at"]
        read_only_fields = ["id", "user", "created_at", "updated_at"]

    def validate_status(self, value):
        valid = ["todo", "in_progress", "done"]
        if value not in valid:
            raise serializers.ValidationError(
                f"Statut invalide. Choix possibles : {valid}"
            )
        return value