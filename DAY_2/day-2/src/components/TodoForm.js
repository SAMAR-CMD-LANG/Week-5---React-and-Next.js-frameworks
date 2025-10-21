import React from 'react';
import {useState} from 'react';
 const TodoForm = ({addTodo}) => {
    const[value,setValue]=useState("")
    function handleChange(e){
        const value=e.target.value;
        setValue(value);
    }
    function handleSubmit(e){
        e.preventDefault();
        addTodo(value);
        setValue("")

    }
  return (
    <form className='todoform' onSubmit={handleSubmit}>
        <input type='text' className='todo-input' value={value} placeholder='what is the task today' onChange={handleChange}/>
        <button type="submit" className='todo-btn'>Add Task</button>

    </form>
  )
}
export default TodoForm;
