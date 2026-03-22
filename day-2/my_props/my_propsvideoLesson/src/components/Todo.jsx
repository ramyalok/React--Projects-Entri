import React, { useState } from 'react'

const Todo = () => {
const[todo,setTodo]=useState([]);
const [newTodo,setNewTodo] =useState("");

const addTodo = ()=>{
  if(newTodo.trim() !== ""){
    setTodo([...todo, newTodo.trim()]);
    setNewTodo("");
  }
};
const handleInputchange =(e)=>{
  setNewTodo(e.target.value);
}
  return (
    <>
      <div>
        <input type="text" value={newTodo} onChange={handleInputchange}/>
        <button onClick={() => addTodo()}>Add Todo</button>
        <ul>
          {todo.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Todo