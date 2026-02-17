"use client"
import { useEffect, useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const store = localStorage.getItem("todo-store");
      return store ? JSON.parse(store) : [];
    } catch (error) {
      console.log(error);
    }
  });
  const [inputValues, setInputValues] = useState("");

  interface Todo {
    id: string;
    title: string;
    completed: boolean;
  }
  const handleAdd = () => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: inputValues,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
    setInputValues("");
  };
  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };
  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id === id) return { ...todo, completed: !todo.completed };
        return {...todo,completed:false};
      }),
    );
  };
  useEffect(() => {
    localStorage.setItem("todo-store", JSON.stringify(todos));
  }, [todos]);

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div>
      <div>
        <div>
          <span>Todo tracker</span>
        </div>
        <div>
          <span>total {total}    </span>
          <span>completed {completed}    </span>
          <span>pending {pending}    </span>
        </div>
        <div>
          <form onSubmit={handleAdd}>
            <input
              type="text"
              onChange={(e) => setInputValues(e.target.value)}
            ></input>
            <button type="submit">Add</button>
          </form>
        </div>
        <div>
          {todos.map(todo => 
            <div key={todo.id}>
              <input type="checkbox" onChange={() => handleToggle(todo.id)} checked={todo.completed}/>
              <span>{todo.title}</span>
              <button onClick={() => handleDelete(todo.id)}>Delete</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
