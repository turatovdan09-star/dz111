import { useTodoStore } from "../../zustand/todo-store";

const TodoList = () => {
  const title = useTodoStore((state) => state.title);
  const todos = useTodoStore((state) => state.todos);
  const setTitle = useTodoStore((state) => state.setTitle);
  const addTodo = useTodoStore((state) => state.addTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);
  const toggleTodo = useTodoStore((state) => state.toggleTodo);

  return (
    <div className="todo">
      <h1>Todo List</h1>

      <div className="todo-form">
        <input
          type="text"
          value={title}
          placeholder="Task"
          onChange={(event) => setTitle(event.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li className="todo-item" key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />

            <span className={todo.completed ? "done" : ""}>{todo.title}</span>

            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
