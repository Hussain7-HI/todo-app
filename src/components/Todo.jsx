
import { useState } from "react";
import "./Todo.css";
import EditIcon from '../EditIcon'
import DeleteIcon from '../DeleteIcon'
const Todo = () => {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [toast, setToast] = useState("");
  const [dragIndex, setDragIndex] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const addTask = () => {
    if (!taskInput.trim()) {
      alert("Please enter a task ❗");
      return;
    }

    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex].text = taskInput;
      setTasks(updated);
      setEditIndex(null);
      showToast("Task updated ✏️");
    } else {
      setTasks([...tasks, { text: taskInput, done: false }]);
      showToast("Task added ✅");
    }

    setTaskInput("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    setTasks(tasks.filter((_, i) => i !== index));
    showToast("Task deleted ❌");
  };

  const editTask = (index) => {
    setTaskInput(tasks[index].text);
    setEditIndex(index);
  };

  const handleDragStart = (index) => setDragIndex(index);

  const handleDrop = (index) => {
    const updated = [...tasks];
    const dragged = updated.splice(dragIndex, 1)[0];
    updated.splice(index, 0, dragged);
    setTasks(updated);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "todo") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <div className={`page ${darkMode ? "dark" : ""}`}>
      <div className="todo-box">
        <header>
          <h2>📝 My daily routine</h2>
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </header>
    
        <div className="input-area">
          <input
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="Enter task..."
          />
          <button onClick={addTask}>
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        <div className="filters">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("todo")}>Todo</button>
          <button onClick={() => setFilter("done")}>Done</button>
        </div>

        <ul >
          {filteredTasks.map((task, index) => (
            <li
              key={index}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(index)}
              className={task.done ? "done" : ""}
            >
              <span onClick={() => toggleTask(index)}>{task.text}</span>
              <div style={{display:"flex"}}>
                <button onClick={() => editTask(index)}><EditIcon size={30} color="#000"/></button>
                <button onClick={() => deleteTask(index)}><DeleteIcon size={30} color="#eb1111"/></button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* TOAST – screen corner */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export default Todo;
