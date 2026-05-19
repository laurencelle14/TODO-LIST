const STATUS_CONFIG = {
  todo: { label: 'À faire', badge: 'badge-warning' },
  in_progress: { label: 'En cours', badge: 'badge-info' },
  done: { label: 'Terminée', badge: 'badge-success' },
}

export default function TaskItem({ task, onDelete, onUpdateStatus }) {
  const config = STATUS_CONFIG[task.status]

  return (
    <div className="card bg-base-100 shadow hover:shadow-md transition-shadow">
      <div className="card-body py-4 px-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1 flex-1">
            <h3 className={`font-semibold text-base ${task.status === 'done' ? 'line-through opacity-50' : ''}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-base-content/60">{task.description}</p>
            )}
            <span className={`badge badge-sm mt-1 ${config.badge}`}>
              {config.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              className="select select-bordered select-sm"
              value={task.status}
              onChange={e => onUpdateStatus(task.id, e.target.value)}
            >
              <option value="todo">À faire</option>
              <option value="in_progress">En cours</option>
              <option value="done">Terminée</option>
            </select>

            <button
              className="btn btn-ghost btn-sm text-error"
              onClick={() => onDelete(task.id)}
            >
              🗑
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}