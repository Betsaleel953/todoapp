import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus, Trash2, CheckCircle, Circle } from "lucide-react";
import "./App.css";

function App() {
  const iconSize = 16;
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    isComplete: false,
  });

  const [taskList, setTaskList] = useState(() => {
    const savedTasks = localStorage.getItem('todoTasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Save tasks to localStorage whenever taskList changes
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(taskList));
  }, [taskList]);

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function add(task) {
    if (task.title.trim() === "") return;
    const newTask = { ...task, id: uuidv4(), isComplete: false };
    setTaskList((previous) => [...previous, newTask]);
    setFormData({ title: "", desc: "", isComplete: false });
  }

  function deleteTask(id) {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  }

  function complete(id) {
    setTaskList((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task
      )
    );
  }

  function clearCompleted() {
    setTaskList((previous) => previous.filter((task) => !task.isComplete));
  }

  const activeTasks = taskList.filter((task) => !task.isComplete);
  const completedTasks = taskList.filter((task) => task.isComplete);

  return (
    <div className="app-container">
      <h1>✨ Modern Todo App</h1>

      <div className="form-container">
        <form onSubmit={(e) => { e.preventDefault(); add(formData); }}>
          <div className="input-group">
            <input
              type="text"
              name="title"
              placeholder="Enter task title..."
              onChange={handleChange}
              value={formData.title}
              required
            />
            <input
              type="text"
              name="desc"
              placeholder="Enter task description (optional)..."
              onChange={handleChange}
              value={formData.desc}
            />
            <button type="submit" className="add-btn">
              <Plus size={iconSize} /> Add Task
            </button>
          </div>
        </form>
      </div>

      <div className="task-section">
        <h2>📝 Active Tasks ({activeTasks.length})</h2>
        {activeTasks.length === 0 ? (
          <div className="empty-state">
            <p>No active tasks. Add one above! 🎉</p>
          </div>
        ) : (
          <ul className="task-list">
            {activeTasks.map((task) => (
              <li key={task.id} className="task-item">
                <div className="task-content">
                  <div className="task-title">{task.title}</div>
                  {task.desc && <div className="task-desc">{task.desc}</div>}
                </div>
                <div className="task-actions">
                  <button
                    className="btn complete-btn"
                    onClick={() => complete(task.id)}
                  >
                    <CheckCircle size={iconSize} />
                    Complete
                  </button>
                  <button
                    className="btn delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    <Trash2 size={iconSize} />
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="task-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>✅ Completed Tasks ({completedTasks.length})</h2>
          {completedTasks.length > 0 && (
            <button
              className="btn delete-btn"
              onClick={clearCompleted}
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              Clear All
            </button>
          )}
        </div>
        {completedTasks.length === 0 ? (
          <div className="empty-state">
            <p>No completed tasks yet. Keep going! 💪</p>
          </div>
        ) : (
          <ul className="task-list">
            {completedTasks.map((task) => (
              <li key={task.id} className="task-item completed-task">
                <div className="task-content">
                  <div className="task-title">{task.title}</div>
                  {task.desc && <div className="task-desc">{task.desc}</div>}
                </div>
                <div className="task-actions">
                  <button
                    className="btn complete-btn"
                    onClick={() => complete(task.id)}
                  >
                    <Circle size={iconSize} />
                    Undo
                  </button>
                  <button
                    className="btn delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    <Trash2 size={iconSize} />
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
