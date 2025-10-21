import { useState } from "react";
function ToDoList() {
  const [tasks, setTasks] = useState(["eat", "sleep"]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(e) {
    setNewTask(e.target.value);
  }
  function addTask(e) {
    e.preventDefault();
    if (newTask.trim() !== "") {
      setTasks((previousState) => {
        return [...previousState, newTask];
      });
      setNewTask("");
    }
  }
  function deleteTask(index) {
    const updatedTasks = tasks.filter((task, i) => {
      return i !== index;
    });
    setTasks(updatedTasks);
  }
  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }
  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }
  return (
    <>
      <div className="to-do-list">
        <h1>To-do List</h1>
        <div className="total">Total Tasks:{tasks.length}</div>
        <div>
          <input
            type="text"
            placeholder="Enter a task..."
            onChange={handleInputChange}
            value={newTask}
          />
          <button onClick={addTask} className="add-btn">
            Add Task
          </button>
        </div>
        <ol>
          {tasks.map((task, index) => {
            return (
              <li key={index}>
                <span className="text">{task}</span>
                <button
                  className="del-btn"
                  onClick={() => {
                    deleteTask(index);
                  }}
                >
                  delete
                </button>
                <button
                  className="move-btn"
                  onClick={() => {
                    moveTaskUp(index);
                  }}
                >
                  ☝️
                </button>
                <button
                  className="move-btn"
                  onClick={() => {
                    moveTaskDown(index);
                  }}
                >
                  👇
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}

export default ToDoList;
