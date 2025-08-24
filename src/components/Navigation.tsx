import { Link, useLocation } from "react-router-dom"

const Navigation = () => {
  const location = useLocation()

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className={`text-4xl font-extrabold text-center mb-8 
            bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 
            bg-clip-text text-transparent ${location.pathname === "/" ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
        >
          Products App
        </Link>
        <Link
          to="/todo"
          className={`text-4xl font-extrabold text-center mb-8 
            bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 
            bg-clip-text text-transparent ${location.pathname === "/todo" ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
        >
          ToDo App
        </Link>
      </div>
    </div>
  )
}

export default Navigation
