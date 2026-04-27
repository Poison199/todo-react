import { useState, useEffect } from "react";
import { Trash2, FolderPen } from "lucide-react";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  function addTask() {
    if (input.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
    setInput("");
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function startEdit(task) {
    setEditId(task.id);
    setEditText(task.text);
  }

  function saveEdit(id) {
    if (editText.trim() === "") return;

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: editText } : task)),
    );

    setEditId(null); // exit edit mode
  }

  const filteredTask = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="app">
      <div className="Header">Todo App</div>

      {/* Add task */}
      <div className="add-section">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Filters */}
      <div className="filter-section">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("active")}>Active</button>
      </div>

      {/* Task list */}
      <div className="task-section">
        <ul>
          {filteredTask.map((task) => (
            <li
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={task.completed ? "done" : "undone"}
            >
              {editId === task.id ? (
                <>
                  <input
                    className="edit-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <button
                    className="save-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      saveEdit(task.id);
                    }}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span className="task-box">{task.text}</span>
                  <div className="buttons">
                    <button
                      className="edit-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        startEdit(task);
                      }}
                    >
                      <FolderPen />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTask(task.id);
                      }}
                    >
                      <Trash2 />
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
