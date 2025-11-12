import { useState, useEffect } from "react";

function App() {
  // 🧠 Step 1: useState for task list and input
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  // 📥 Step 2: Load tasks from localStorage when component mounts
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  // 💾 Step 3: Save tasks to localStorage when tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ✏️ Step 4: Handle input typing
  const handleInputChange = (e) => {
    setTaskInput(e.target.value);
  };

  // ➕ Step 5: Add a new task
  const addTask = () => {
    if (taskInput.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: taskInput,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  // ✅ Step 6: Toggle task completion
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  };

  // ❌ Step 7: Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // 🖼️ UI
  return (
    <div style={styles.container}>
      <h2>📝 Simple To-Do List</h2>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={taskInput}
          onChange={handleInputChange}
          placeholder="Enter a new task..."
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addButton}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {tasks.map((task) => (
          <li key={task.id} style={styles.listItem}>
            <span
              onClick={() => toggleTask(task.id)}
              style={{
                textDecoration: task.isCompleted ? "line-through" : "none",
                color: task.isCompleted ? "gray" : "black",
                cursor: "pointer",
              }}
            >
              {task.text}
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              style={styles.deleteButton}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 💅 Simple inline styling
const styles = {
  container: {
    width: "350px",
    margin: "40px auto",
    textAlign: "center",
    border: "1px solid #ccc",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9",
    alignItems:"center",
    justifyContent:"center",
    marginLeft:"280px",
  },
  inputContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    flex: 1,
    marginRight: "10px",
    borderRadius: "5px",
    border: "1px solid #aaa",
  },
  addButton: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
  },
  list: {
    listStyleType: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: "8px 10px",
    marginBottom: "8px",
    borderRadius: "5px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  deleteButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },
};

export default App;
