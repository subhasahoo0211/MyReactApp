
import React, { useState } from 'react';
import './App.css';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

const initialTodos: Todo[] = [
  { id: 1, text: 'Learn React', completed: false },
  { id: 2, text: 'Build a Todo App', completed: false },
  { id: 3, text: 'Master TypeScript', completed: false },
];

function App() {
  const [todos] = useState<Todo[]>(initialTodos);

  return (
    <div className="App">
      <h1>Todo List</h1>
      <ul className="todo-list">
        {todos.map(todo => (
          <li
            key={todo.id}
            className={todo.completed ? 'completed' : ''}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
