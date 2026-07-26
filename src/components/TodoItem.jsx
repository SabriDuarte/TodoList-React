function TodoItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <li className={`todo-item ${task.completed ? "completed" : ""}`}>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />

        <span>{task.text}</span>
      </label>

      <button
        type="button"
        className="delete-button"
        onClick={() => onDeleteTask(task.id)}
      >
        Eliminar
      </button>
    </li>
  );
}

export default TodoItem;