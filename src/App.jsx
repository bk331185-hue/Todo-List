import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { MdEditSquare } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])


  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()

  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLS()
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }

  const toggleFinished = (e) => {
    setShowFinished(!showFinished)
  }



  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-300 min-h-[80vh] md:w-1/2">
      <h1 className='text-2xl font-bold text-center'>iTask - Manage Your Tasks at One Place</h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold '>Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='w-full bg-white rounded-lg p-2 placeholder:text-gray-500' placeholder='Enter a new todo...' />
          <button onClick={handleAdd} disabled={todo.length <= 3} className=' p-2 bg-violet-800 hover:bg-violet-950 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:p-2 text-sm font-bold text-white rounded-md'>Save</button>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} className='mr-4 mb-2' /> Show Finished
        <div className='h-px bg-black opacity-40 w-[90%] mx-auto my-2'></div>
        <h2 className='text-lg font-bold'>Your Todos</h2>
        {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
        <div className="todos">
          {todos.map(item => {

            return (showFinished || !item.isCompleted) && (<div key={item.id} className="todo flex w-full justify-between mt-2">
              <div className='flex gap-4'>
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex h-full">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='mx-2 bg-violet-800 hover:bg-violet-950 px-2 py-0.5 text-sm font-bold text-white rounded-md'><MdEditSquare /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 px-2 py-0.5 text-sm font-bold text-white rounded-md'><MdDeleteForever /></button>
              </div>
            </div>)
          })}
        </div>

      </div>
    </>
  )
}

export default App
