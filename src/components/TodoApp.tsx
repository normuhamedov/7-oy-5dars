"use client"

import { useState, type FormEvent } from "react"

interface TodoType {
  id: number
  value: string
}

const TodoApp = () => {
  const [todos, setTodos] = useState<TodoType[]>([])
  const [inputValue, setInputValue] = useState("")

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (inputValue.trim() === "") return

    const newTodo: TodoType = {
      id: Date.now(),
      value: inputValue.trim(),
    }

    setTodos([...todos, newTodo])
    setInputValue("")
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const editTodo = (id: number, value: string) => {
    setInputValue(value)
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-400">
      <div className="pt-10">
        <form
          onSubmit={handleSubmit}
          className="todo-form w-[500px] p-5 bg-red-700 rounded-2xl mx-auto mt-[100px] flex gap-2 mb-4"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full p-2 rounded-2xl border border-slate-500 bg-white outline-none"
            placeholder="Enter todo"
            autoComplete="off"
          />
          <button type="submit" className="bg-green-500 text-white px-4 rounded hover:bg-green-600 transition-colors">
            Add
          </button>
        </form>

        <ul className="w-[500px] p-5 bg-red-700 rounded-2xl mx-auto mt-5">
          {todos.map((todo) => (
            <li key={todo.id} className="flex justify-between items-center bg-gray-200 px-3 py-2 mb-2 rounded-2xl">
              <span className="text-gray-800">{todo.value}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => editTodo(todo.id, todo.value)}
                  className="text-blue-500 hover:text-blue-700 transition-colors"
                  title="Edit"
                >
                  🔄️
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                  title="Delete"
                >
                  ✖️
                </button>
              </div>
            </li>
          ))}
          {todos.length === 0 && <li className="text-white text-center py-4">No todos yet. Add one above!</li>}
        </ul>
      </div>
    </div>
  )
}

export default TodoApp
