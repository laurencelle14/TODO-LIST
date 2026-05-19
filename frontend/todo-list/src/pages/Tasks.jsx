import { useState, useEffect, useCallback } from 'react'
import api from '../api/axios'
import TaskItem from '../components/TaskItem'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [filter, setFilter] = useState('all')

  const fetchTasks = useCallback(async () => {
    try {
      const res = await api.get('/tasks/')
      setTasks(res.data)
    } catch {
      window.location.href = '/login'
    }
  }, [])

  const createTask = async (e) => {
    e.preventDefault()
    try {
      await api.post('/tasks/', { title, description, status: 'todo' })
      setTitle('')
      setDescription('')
      fetchTasks()
    } catch {
      console.error('Erreur création tâche')
    }
  }

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}/`)
    fetchTasks()
  }

  const updateStatus = async (id, status) => {
    await api.patch(`/tasks/${id}/`, { status })
    fetchTasks()
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    window.location.href = '/login'
  }

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true
    return task.status === filter
  })

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  }

  return (
    <div className="min-h-screen bg-base-200">
      {/* Navbar */}
      <div className="navbar bg-base-100 shadow-md px-6">
        <div className="flex-1">
          <span className="text-xl font-bold">📝 Mes tâches</span>
        </div>
        <div className="flex-none">
          <button className="btn btn-ghost btn-sm" onClick={logout}>
            Déconnexion
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-6 flex flex-col gap-6">

        {/* Stats */}
        <div className="stats shadow w-full">
          <div className="stat">
            <div className="stat-title">Total</div>
            <div className="stat-value text-primary">{stats.total}</div>
          </div>
          <div className="stat">
            <div className="stat-title">À faire</div>
            <div className="stat-value text-warning">{stats.todo}</div>
          </div>
          <div className="stat">
            <div className="stat-title">En cours</div>
            <div className="stat-value text-info">{stats.in_progress}</div>
          </div>
          <div className="stat">
            <div className="stat-title">Terminées</div>
            <div className="stat-value text-success">{stats.done}</div>
          </div>
        </div>

        {/* Formulaire */}
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h3 className="card-title text-lg">Nouvelle tâche</h3>
            <form onSubmit={createTask} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Titre de la tâche *"
                className="input input-bordered w-full"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />
              <textarea
                placeholder="Description (optionnel)"
                className="textarea textarea-bordered w-full"
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
              <button className="btn btn-primary" type="submit">
                + Ajouter
              </button>
            </form>
          </div>
        </div>

        {/* Filtres */}
        <div className="join w-full">
          {['all', 'todo', 'in_progress', 'done'].map(f => (
            <button
              key={f}
              className={`join-item btn btn-sm flex-1 ${filter === f ? 'btn-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'Tout' : f === 'todo' ? 'À faire' : f === 'in_progress' ? 'En cours' : 'Terminées'}
            </button>
          ))}
        </div>

        {/* Liste des tâches */}
        <div className="flex flex-col gap-3">
          {filteredTasks.length === 0 ? (
            <div className="text-center text-base-content/50 py-12">
              Aucune tâche ici 👀
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onDelete={deleteTask}
                onUpdateStatus={updateStatus}
              />
            ))
          )}
        </div>

      </div>
    </div>
  )
}