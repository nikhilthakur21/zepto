import { useEffect, useState } from 'react'
import axios from 'axios'

export default function List() {
  const [products, setProducts] = useState([])

  const getProducts = async () => {
    try {
      const res = await axios.get('https://fakestoreapi.com/products')
      setProducts(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getProducts()
  }, [])

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <div className="flex flex-wrap gap-4 ml-18">
        {products.map((item) => (
          <div key={item.id} className="w-64 border rounded-lg p-4">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-40 object-contain"
            />
            <h2 className="font-bold mt-3">{item.title}</h2>
            <p className="text-cyan-600 font-bold mt-2">${item.price}</p>
            <p className="text-gray-500">{item.category}</p>
            <button className="bg-gray-600 text-white p-2 rounded mt-3 w-full">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
