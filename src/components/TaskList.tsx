import type { Task } from '../types/Task';
import './TaskList.css';

type Props = {
  tasks: Task[];
  onDelete: (id: number) => void;
};

function TaskList({ tasks, onDelete }: Props) {
  return (
    <div className="task-list">
      {tasks.map(task => (
        <div className="task-item" key={task.id}>
          <b>{task.title}</b> ({task.priority})

          <div>
            <small>{task.datetime}</small>
          </div>

          <p>{task.description}</p>

          {task.tags.length > 0 && (
            <div className="task-tags">
              Теги: {task.tags.join(', ')}
            </div>
          )}

          <button onClick={() => onDelete(task.id)}>
            Видалити
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
