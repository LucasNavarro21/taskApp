export default function TaskItem({ task, onUpdate, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div>
        <strong>{task.title}</strong> <br />
        {task.description}
      </div>
      <div>
        <button onClick={() => onUpdate(task.id, { completed: !task.completed })}>
          {task.completed ? 'Desmarcar' : 'Completar'}
        </button>
        <button onClick={() => onDelete(task.id)}>Eliminar</button>
      </div>
    </li>
  );
}
