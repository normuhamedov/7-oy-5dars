"use client"

import { useState, useEffect } from "react"

interface Product {
  id: number
  title: string
  price: number
  thumbnail: string
  category: string
}

interface Category {
  slug: string
  name: string
  url: string
}

const ProductsApp = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [activeCategory, setActiveCategory] = useState<string>("all")
  const [loading, setLoading] = useState(true)

  const fetchCategories = async (): Promise<Category[]> => {
    const res = await fetch("https://dummyjson.com/products/categories")
    const data: Category[] = await res.json()
    return data
  }

  const fetchAllProducts = async (): Promise<Product[]> => {
    const res = await fetch("https://dummyjson.com/products?limit=100")
    const data = await res.json()
    return data.products
  }

  const fetchProductsByCategory = async (category: string): Promise<Product[]> => {
    const res = await fetch(`https://dummyjson.com/products/category/${category}`)
    const data = await res.json()
    return data.products
  }

  useEffect(() => {
    const init = async () => {
      try {
        const [categoriesData, allProducts] = await Promise.all([fetchCategories(), fetchAllProducts()])
        setCategories(categoriesData)
        setProducts(allProducts)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching data:", error)
        setLoading(false)
      }
    }

    init()
  }, [])

  const handleCategoryClick = async (categorySlug: string) => {
    setActiveCategory(categorySlug)
    setLoading(true)

    try {
      if (categorySlug === "all") {
        const allProducts = await fetchAllProducts()
        setProducts(allProducts)
      } else {
        const categoryProducts = await fetchProductsByCategory(categorySlug)
        setProducts(categoryProducts)
      }
    } catch (error) {
      console.error("Error fetching products:", error)
    } finally {
      setLoading(false)
    }
  }

  const baseBtnClass = `
    px-5 py-2 rounded-full font-semibold text-white 
    bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
    shadow-md transition duration-300
    hover:from-pink-500 hover:to-yellow-500
    active:scale-95
  `

  const activeBtnClass = `
    px-5 py-2 rounded-full font-semibold text-white 
    bg-gradient-to-r from-green-400 via-blue-500 to-purple-600
    shadow-lg scale-105
  `

  if (loading && categories.length === 0) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6">
      {/* Category Buttons */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        <button
          onClick={() => handleCategoryClick("all")}
          className={activeCategory === "all" ? activeBtnClass : baseBtnClass}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category.slug}
            onClick={() => handleCategoryClick(category.slug)}
            className={activeCategory === category.slug ? activeBtnClass : baseBtnClass}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="text-center text-white text-xl">Loading products...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden 
                transform transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={product.thumbnail || "/placeholder.svg"}
                alt={product.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800">{product.title}</h3>
                <p className="text-gray-500 mt-2">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductsApp
