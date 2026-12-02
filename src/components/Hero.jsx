export default function Hero() {
  return (
    <div className="w-full px-4 mt-6">
      <div className="w-full h-64 bg-cyan-200 rounded-2xl flex items-center justify-start px-10">
        <div className="text-left">
          <h1 className="text-4xl font-bold text-6xl text-cyan-800">
            PAAN CORNER
          </h1>

          <p className=" font-bold text-4xl text-lg text-cyan-700 mt-2">
            Get Smoking accesories, fresheners & more deliverd in minutes!
          </p>

          <button className="bg-gray-700 font-bold text-white px-6 py-3 rounded-lg mt-5 hover:bg-green-700">
            Order Now
          </button>
        </div>
      </div>
    </div>
  )
}
