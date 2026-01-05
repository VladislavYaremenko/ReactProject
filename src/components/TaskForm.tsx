import { useState } from 'react';
import type { Task } from '../types/Task';
import './TaskForm.css';

type Props = {
  onTaskCreated: (task: Task) => void;
};

function TaskForm({ onTaskCreated }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [datetime, setDatetime] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('low');
  const [tags, setTags] = useState('');

  const handleSubmit = async () => {
    if (!title || !datetime) {
      alert('Заповніть всі поля');
      return;
    }

    const newTask = {
      title,
      description,
      datetime,
      priority,
      tags: tags.split(',').map(t => t.trim()),
    };

    const response = await fetch('http://localhost:3000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask),
    });

    const savedTask: Task = await response.json();
    onTaskCreated(savedTask);

    setTitle('');
    setDescription('');
    setDatetime('');
    setTags('');
  };

  return (
    <div className="task-form">
      <input placeholder="Назва" value={title} onChange={e => setTitle(e.target.value)} />
      <input type="datetime-local" value={datetime} onChange={e => setDatetime(e.target.value)} />
      <textarea placeholder="Опис" value={description} onChange={e => setDescription(e.target.value)} />

      <select value={priority} onChange={e => setPriority(e.target.value as any)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input placeholder="Теги через кому" value={tags} onChange={e => setTags(e.target.value)} />

      <button onClick={handleSubmit}>Додати</button>
    </div>
  );
}

export default TaskForm;
