import { useState } from 'react';

import './App.css';
import Card from '../components/Card/index';

function App() 
{
  //const [count, setCount] = useState(0)

  const [title, setTitle]         = useState("");
  const [categoria, setCategoria] = useState("");

  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if ((title.trim() !== '' && categoria.trim() === '') || 
        (title.trim() === '' && categoria.trim() !== ''))
    {
      alert("Erro! Descrição da tarefa incompleta.");
    }

    if (title.trim() !== '' && categoria.trim() !== '') 
    {
      const newTodos = {
        id: Date.now(),
        text: title,
        category: categoria,
        completed: false
      };

      setTodos((prevTodos) => [...prevTodos, newTodos]);
    
      setTitle("");
      setCategoria("");
    };
  }

  const handleComplete = (id) => {
    setTodos((prevTodos) => prevTodos.map((todo) => (
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )))
  }

  const handleDelete = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

   return (
    <div className='todo-list'>
      <h1 id="title">Lista de Tarefas</h1>
      <div className='search'>
        <h2>Pesquisar: </h2>
        <input type="search" placeholder='Digite para pesquisar...'/>
      </div>
      <hr/>
      <div className='filter'>
        <h2>Filtrar: </h2>

        <div className='separator'>
          <div>
            <label id="status">Status:</label>
            <br/>
            <select id="options-task">
              <option value="Todas">Todas</option>
              <option value="Completas">Completas</option>
              <option value="Incompletas">Incompletas</option>
            </select>
          </div>
          <div className='alphabetical-order'>
            <label id="order">Ordem Alfabética:</label>
            <br/>
            <button type="submit">Asc</button>
            <button type="submit">Desc</button>
          </div>
        </div>
        
      </div>
      <hr/>
      {todos.map((todo) => (
          <Card 
            key={todo.id}
            todo={todo}
            onComplete={handleComplete}
            onDelete={handleDelete}
          />
      ))
      }
      
      {/* <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text + " | " + todo.category}
          </li>
        ))
        }
      </ul> */}
      <hr/>
      <div className='create-task'> 
        <h2>Criar Tarefa:</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Digite o título'/>
          <br/>
          <select defaultValue="" id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="" disabled hidden>Selecione uma categoria</option>
            <option value="Trabalho">Trabalho</option>
            <option value="Pessoal">Pessoal</option>
            <option value="Estudo">Estudo</option>
          </select>
          <button type="submit">Criar tarefa</button>
        </form>
      </div>
    </div>
   )
}

export default App;
