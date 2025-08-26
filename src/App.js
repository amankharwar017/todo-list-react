import TodoForm from "./TodoForm";
import Todos from "./Todos";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Learn Guitar", Completed: false },
    { id: 2, title: "Learn React", Completed: true },
    { id: 3, title: "Learn Java", Completed: false },
  ]);
  const addTodo = (newTodo) => {
    //is function ko todoform call karega
    setTodos((prevState) => [...prevState, newTodo]);
  };
  const removeTodo = (id) => {
    setTodos((prevState) => prevState.filter((todo) => todo.id !== id));
  };
  const toggleCompleted = (id) => {
    // method 1
    // const newTodos = [];
    // for (let todo of todos) {
    //   if (todo.id === id) {
    //     newTodos.push({ ...todo, completed: !todo.Completed });
    //   } else {
    //     newTodos.push(todo);
    //   }
    // }
    // setTodos(newTodos);

    //method 2
    setTodos((prevState) => {
      return prevState.map((todo) => {
        if (todo.id === id) {
          return { ...todo, Completed: !todo.Completed };
        } else {
          return todo;
        }
      });
    });
  };
  return (
    <div className="container">
      <ToastContainer />
      <h1 className="main-title">Todo List</h1>
      <TodoForm addTodo={addTodo} />
      <Todos
        todos={todos}
        toggleCompleted={toggleCompleted}
        removeTodo={removeTodo}
      />
    </div>
  );
}

export default App;
