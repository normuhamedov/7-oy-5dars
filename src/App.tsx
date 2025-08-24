import { Routes, Route } from "react-router-dom"
import Navigation from "./components/Navigation"
import ProductsApp from "./components/ProductsApp"
import TodoApp from "./components/TodoApp"

function App() {
  return (
    <div className="bg-gray-100 min-h-screen font-sans animate-gradient bg-gradient-to-r from-red-500 via-yellow-800 to-red-500">
      <Navigation />
      <Routes>
        <Route path="/" element={<ProductsApp />} />
        <Route path="/todo" element={<TodoApp />} />
      </Routes>
    </div>
  )
}

export default App
