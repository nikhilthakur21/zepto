export default function Nav() {
  const categories = [
    'All',
    'Cafe',
    'Home',
    'Toys',
    'Fresh',
    'Electronics',
    'Mobiles',
    'Beauty',
    'Fashion',
    'Pharmacy',
  ]

  return (
    <div className="w-full px-4">
      <nav className="w-full bg-white border border-gray-200 mt-4 rounded-2xl p-4">
        <div className="flex items-center justify-between gap-6 overflow-x-auto">
          {categories.map((item, index) => (
            <div
              key={index}
              className="  text-gray-700 font-medium font-bold text-xl hover:text-purple-600"
            >
              {item}
            </div>
          ))}
        </div>
      </nav>
    </div>
  )
}
