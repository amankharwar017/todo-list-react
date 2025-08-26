import React from "react";
import { ImCross } from "react-icons/im";
function Todo({ id, Completed, title, toggleCompleted, removeTodo }) {
  return (
    <div className="todo">
      {/* <p>completed: {Completed ? "true" : "false"}</p> */}
      <div className="todo-title">
        <input
          type="checkbox"
          checked={Completed}
          onChange={() => {
            toggleCompleted(id);
          }}
        ></input>
        <p className={`${Completed ? "completed" : ""}`}>{title}</p>
      </div>
      <div className="cross-btn" onClick={() => removeTodo(id)}>
        <ImCross />
      </div>
    </div>
  );
}

export default Todo;
