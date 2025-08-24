import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getTasks } from '../redux/actions/taskActions';
import axios from 'axios';

export default function Dashboard() {
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.tasks.tasks);
  const [title, setTitle] = useState('');

  useEffect(() => {
    dispatch(getTasks());
  }, [dispatch]);

  const token = localStorage.getItem('token');

  const createTask = async () => {
    if (!title) return;
    await axios.post('http://localhost:5000/api/tasks', { title }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTitle('');
    dispatch(getTasks());
  };

  const toggleComplete = async (task) => {
    await axios.put(`http://localhost:5000/api/tasks/${task._id}`, {
      title: task.title,
      completed: !task.completed
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    dispatch(getTasks());
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    dispatch(getTasks());
  };

  return (
    <div>
      <h2>Task Manager</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New Task" />
      <button onClick={createTask}>Add Task</button>
      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            <span
              style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
              onClick={() => toggleComplete(task)}
            >
              {task.title}
            </span>
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}