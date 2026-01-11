import { useState } from 'react';
import './App.css';

function App() {
  const [todoList, setTodoList] = useState([]);
  const [task, setTask] = useState('');
  const addTask = () => {
    if (task.trim() === '') return;
    const newTask = {
      id: Date.now(),
      text: task,
      status: 'todo',
    };

    setTodoList([...todoList, newTask]);
    setTask('');
  };

  const deleteTask = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  };

  const moveTask = (id, newStatus) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const todo = todoList.filter((item) => item.status === 'todo');
  const inProgress = todoList.filter((item) => item.status === 'inprogress');
  const done = todoList.filter((item) => item.status === 'done');

  return (
    <>
      <h1>Kanban Board</h1>
      <div className="container">
        <div className="toDo">
          <h2>Todo</h2>
          <input
            placeholder="Enter a Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
          <ul style={{ listStyle: 'none' }}>
            {todo.map((item) => (
              <li key={item.id} className="item">
                <span>{item.text}</span>
                <button onClick={() => moveTask(item.id, 'inprogress')}>
                  In Progress
                </button>
                <button onClick={() => deleteTask(item.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="inProgress">
          <h2>In Progress</h2>
          <ul>
            {inProgress.map((item) => (
              <li key={item.id} className="item">
                <span>{item.text}</span>
                <button onClick={() => moveTask(item.id, 'todo')}>Todo</button>
                <button onClick={() => moveTask(item.id, 'done')}>Done</button>
                <button onClick={() => deleteTask(item.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="done">
          <h2>Done</h2>
          <ul>
            {done.map((item) => (
              <li key={item.id} className="item">
                <span>{item.text}</span>
                <button onClick={() => moveTask(item.id, 'inprogress')}>
                  In Progress
                </button>
                <button onClick={() => deleteTask(item.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
