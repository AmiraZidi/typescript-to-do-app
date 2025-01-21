import React from 'react';
import './App.css';
import InputField from './components/InputField.tsx';
import { useState } from 'react';
import ToDoList from './components/ToDoList.tsx';
export interface Todo{
  id: number;
  todo: string
}

const App: React.FC=()=> {
  const [todo, settodo] = useState<string>("")
  const [todos, settodos] = useState<Todo[]>([])
  return (
    <div className="App">
      <div className='header'>
        <h1>ToDo App</h1>
        </div>
      <InputField todo={todo} settodo={settodo} todos={todos} settodos={settodos}/>
      <ToDoList todos={todos}/>
    </div>
  );
}

export default App;
