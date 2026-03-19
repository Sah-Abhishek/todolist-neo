import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Buy groceries', done: false },
    { id: 2, text: 'Walk the dog', done: true },
    { id: 3, text: 'Read a book', done: false },
  ])
  const [input, setInput] = useState('')

  const addTask = () => {
    const text = input.trim()
    if (!text) return
    setTasks([...tasks, { id: Date.now(), text, done: false }])
    setInput('')
  }

  const toggle = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const remove = (id) => setTasks(tasks.filter((t) => t.id !== id))

  const pending = tasks.filter((t) => !t.done).length

  return (
    <div className="app">
      <header>
        <h1>To-Do List</h1>
        <span className="badge">{pending} left</span>
      </header>

      <div className="input-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a new task..."
        />
        <button className="add-btn" onClick={addTask}>
          Add
        </button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? 'done' : ''}>
            <button className="check" onClick={() => toggle(task.id)}>
              {task.done ? '✕' : ''}
            </button>
            <span className="task-text">{task.text}</span>
            <button className="delete-btn" onClick={() => remove(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p className="empty">No tasks yet. Add one!</p>}
    </div>
  )
}

export default App
