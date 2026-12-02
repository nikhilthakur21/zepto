const categories = ['Home', 'Delivery Areas', 'Careers', 'Customer Support']

export default function Footer() {
  return (
    <div>
      <nav className="h-50 w-100% bg-white border-t-2 border-gray-200 rounded-2xl ">
        <div className="flex ">
          <div className="items-center gap-3  h-20">
            <div className=" text-orange-300 text-4xl font-bold px-4 py-2 rounded-lg mt-4">
              Zepto
            </div>
          </div>

          <div className=" w-full  flex gap-7 ml-88 mt-6 ">
            <div className=" items-center justify-between gap-6 ">
              {categories.map((item, index) => (
                <div
                  key={index}
                  className="  text-gray-700 font-medium font-bold text-xl gap-2.5 hover:text-amber-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 mr-8 ">
            <i className="fa-brands fa-instagram text-3xl hover:text-amber-200"></i>
            <i className="fa-solid fa-x text-3xl hover:text-amber-200"></i>
            <i className="fa-brands fa-facebook text-3xl hover:text-amber-200"></i>
            <i className="fa-brands fa-linkedin text-3xl hover:text-amber-200"></i>
          </div>
        </div>
      </nav>
    </div>
  )
}
