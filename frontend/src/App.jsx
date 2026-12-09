import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API = 'http://localhost:5000/api/todos'

export default function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [editing, setEditing] = useState(null) // id being edited
  const [editText, setEditText] = useState('')
  const [error, setError] = useState('')
  const fetchTasks = async () => {
    try {
      const { data } = await axios.get(API)
      setTasks(data)
    } catch {
      setError('Could not load tasks — is the server running?')
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])
  const addTask = async (e) => {
    e.preventDefault()
    if (!task.trim()) return
    try {
      await axios.post(API, { task: task.trim() })
      setTask('')
      fetchTasks()
    } catch {
      setError('Could not add task')
    }
  }
  const toggleTask = async (id, completed) => {
    try {
      await axios.put(`${API}/${id}`, { completed: !completed })
      fetchTasks()
    } catch {
      setError('Could not update task')
    }
  }
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`)
      fetchTasks()
    } catch {
      setError('Could not delete task')
    }
  }
  const saveEdit = async (id) => {
    if (!editText.trim()) return cancelEdit()
    try {
      await axios.put(`${API}/${id}`, { task: editText.trim() })
      setEditing(null)
      fetchTasks()
    } catch {
      setError('Could not save changes')
    }
  }
  const cancelEdit = () => {
    setEditing(null)
    setEditText('')
  }
  const clearDone = async () => {
    const doneTasks = tasks.filter((t) => t.completed)
    await Promise.all(doneTasks.map((t) => axios.delete(`${API}/${t._id}`)))
    fetchTasks()
  }
  const done = tasks.filter((t) => t.completed).length
  const pending = tasks.length - done
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0

  const shown = tasks.filter((t) => {
    if (filter === 'Pending') return !t.completed
    if (filter === 'Completed') return t.completed
    return true
  })

  const countFor = (f) =>
    f === 'All' ? tasks.length : f === 'Pending' ? pending : done

  return (
    <div className="app">
      <header>
        <h1>My To-Do List</h1>
        {done > 0 && (
          <button className="clear-btn" onClick={clearDone}>
            Clear completed
          </button>
        )}
      </header>

      {error && (
        <div className="error" onClick={() => setError('')}>
          {error} <span>✕</span>
        </div>
      )}

      <div className="stats">
        <div className="stat"><span>Total</span><b>{tasks.length}</b></div>
        <div className="stat"><span>Pending</span><b>{pending}</b></div>
        <div className="stat"><span>Done</span><b>{done}</b></div>
      </div>

      <div className="progress">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <p className="progress-text">{done} of {tasks.length} completed ({progress}%)</p>
      <form className="add-form" onSubmit={addTask}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a new task..."
        />
        <button type="submit">Add</button>
      </form>
      <div className="filters">
        {['All', 'Pending', 'Completed'].map((f) => (
          <button
            key={f}
            className={filter === f ? 'active' : ''}
            onClick={() => setFilter(f)}
          >
            {f} <small>{countFor(f)}</small>
          </button>
        ))}
      </div>

      <ul className="task-list">
        {shown.length === 0 ? (
          <li className="empty">
            {filter === 'All' ? 'No tasks yet — add one above' : `No ${filter.toLowerCase()} tasks`}
          </li>
        ) : (
          shown.map((t) => (
            <li key={t._id} className={t.completed ? 'done' : ''}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTask(t._id, t.completed)}
              />
              {editing === t._id ? (
                <input
                  className="edit-input"
                  autoFocus
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={() => saveEdit(t._id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit(t._id)
                    if (e.key === 'Escape') cancelEdit()
                  }}
                />
              ) : (
                <span onDoubleClick={() => { setEditing(t._id); setEditText(t.task) }}>
                  {t.task}
                </span>
              )}
              <button className="del" onClick={() => deleteTask(t._id)}>✕</button>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}