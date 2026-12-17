import React from 'react'
import { Todo } from '../App'

interface Props{
    todos:Todo[]
}

const ToDoList= ({todos}:Props) => {
  return (
    <div className='todolist'>
        {todos.map((el)=>
        <div className='todoitem' key={el.id}>
            <h1 className='todotext'>{el.todo}</h1>
        </div>)}
    </div>
  )
}

export default ToDoList