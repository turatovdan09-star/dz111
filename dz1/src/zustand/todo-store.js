import { create } from "zustand";

export const useTodoStore = create((set) => {
  return {
    title: "",
    todos: [{ id: 1, title: "закончить дз", completed: false }],

    setTitle: (value) => {
      set({ title: value });
    },

    addTodo: () => {
      set((state) => {
        if (state.title === "") {
          return state;
        }

        const newTodo = {
          id: Date.now(),
          title: state.title,
          completed: false,
        };

        return {
          todos: [...state.todos, newTodo],
          title: "",
        };
      });
    },

    deleteTodo: (id) => {
      set((state) => ({
        todos: state.todos.filter((todo) => todo.id !== id),
      }));
    },

    toggleTodo: (id) => {
      set((state) => ({
        todos: state.todos.map((todo) => {
          if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
          }

          return todo;
        }),
      }));
    },
  };
});
