# 📝 Todo List Backend — Django + DRF + JWT + PostgreSQL

## ⚡ Setup rapide

```bash
# 1. Créer le projet Django (si pas encore fait)
django-admin startproject todo_project .
python manage.py startapp tasks

# 2. Copier les fichiers fournis dans les bons dossiers

# 3. Installer les dépendances
pip install -r requirements.txt

# 4. Configurer la base de données
# Créer la DB dans PostgreSQL :
# CREATE DATABASE todo_db;

# 5. Copier .env.example → .env et remplir les valeurs
cp .env.example .env

# 6. Migrations
python manage.py makemigrations
python manage.py migrate

# 7. Lancer le serveur
python manage.py runserver
```

---

## 🔗 Endpoints

### Auth

| Méthode | URL | Description | Auth requise |
|---------|-----|-------------|-------------|
| POST | `/api/auth/register/` | Créer un compte | ❌ |
| POST | `/api/auth/login/` | Obtenir access + refresh token | ❌ |
| POST | `/api/auth/refresh/` | Rafraîchir le token | ❌ |

### Tasks

| Méthode | URL | Description | Auth requise |
|---------|-----|-------------|-------------|
| GET | `/api/tasks/` | Lister ses tâches | ✅ |
| POST | `/api/tasks/` | Créer une tâche | ✅ |
| GET | `/api/tasks/<id>/` | Détail d'une tâche | ✅ |
| PUT | `/api/tasks/<id>/` | Modifier complètement | ✅ |
| PATCH | `/api/tasks/<id>/` | Modifier partiellement | ✅ |
| DELETE | `/api/tasks/<id>/` | Supprimer | ✅ |
| GET | `/api/tasks/stats/` | Stats rapides | ✅ |

---

## 📦 Exemples de requêtes

### Register
```json
POST /api/auth/register/
{
  "username": "lalaking",
  "email": "lalaking@mail.com",
  "password": "motdepasse123"
}
```

### Login → récupère le token
```json
POST /api/auth/login/
{
  "username": "lalaking",
  "password": "motdepasse123"
}
// Réponse :
{
  "access": "eyJ...",
  "refresh": "eyJ..."
}
```

### Créer une tâche (avec le token dans le header)
```
Authorization: Bearer eyJ...
```
```json
POST /api/tasks/
{
  "title": "Finir le backend Django",
  "description": "Faire les models, views, serializers",
  "status": "in_progress"
}
```

### Filtrer par statut
```
GET /api/tasks/?status=todo
GET /api/tasks/?status=done
GET /api/tasks/?search=django
```

### Stats
```json
GET /api/tasks/stats/
// Réponse :
{
  "total": 10,
  "todo": 4,
  "in_progress": 3,
  "done": 3
}
```

---

## 🏗️ Structure des fichiers

```
todo_project/
├── manage.py
├── .env                    ← tes variables d'env (ne jamais commit !)
├── .env.example
├── requirements.txt
├── todo_project/
│   ├── settings.py         ← config Django + JWT + DRF
│   └── urls.py             ← routes principales
└── tasks/
    ├── models.py           ← model Task
    ├── serializers.py      ← RegisterSerializer + TaskSerializer
    ├── views.py            ← toutes les views
    ├── urls.py             ← routes de l'app
    └── admin.py            ← config admin Django
```

---

## 🔐 Logique de sécurité

- Chaque tâche a un `ForeignKey` vers `User`
- Dans toutes les views, `get_queryset()` filtre par `user=request.user`
- Même si quelqu'un essaie d'accéder à `/api/tasks/99/` alors que la tâche 99 appartient à un autre user → **404 automatique**
- JWT expire après 2h (access) — le refresh dure 7 jours

---

## 📊 Champs du modèle Task

| Champ | Type | Valeurs |
|-------|------|---------|
| `title` | CharField | texte libre |
| `description` | TextField | texte libre, optionnel |
| `status` | CharField | `todo` / `in_progress` / `done` |
| `created_at` | DateTimeField | auto |
| `updated_at` | DateTimeField | auto |