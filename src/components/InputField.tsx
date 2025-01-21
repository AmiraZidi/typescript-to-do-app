import React from 'react'
import { Todo } from '../App'

interface Props {
    todo: string,
    settodo: React.Dispatch<React.SetStateAction<string>>,
    todos: Todo[],
    settodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

const InputField = ({ todo, settodo, todos, settodos }: Props) => {
    const handleadd = () => {
        settodos([...todos,{id: Math.random(), todo }])
    }
    return (
        <div className='inputfield'>
            <input type="text" placeholder='add task' className='input' onChange={(e)=>settodo(e.target.value)} />
            <button className='addbtn' onClick={()=>handleadd()}>Add</button>
        </div>
    )
}

export default InputField