import { useEffect, useState } from 'react';
import type { Task } from './types/Task';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/tasks')
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const addTask = (task: Task) => {
    setTasks(prev => [...prev, task]);
  };

  const deleteTask = async (id: number) => {
    await fetch(`http://localhost:3000/tasks/${id}`, {
      method: 'DELETE',
    });

    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <>
    <div className="form"><TaskForm onTaskCreated={addTask} /></div>
    <div className="tasks"><TaskList tasks={tasks} onDelete={deleteTask} /></div>
    </>
  );
}

export default App;
