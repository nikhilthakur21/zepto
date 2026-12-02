export default function Nav() {
  return (
    <div>
      <nav className="h-25 w-100% bg-white   rounded-2xl ">
        <div className="flex">
          <div className="items-center gap-3  h-20">
            <div className=" text-purple-700 text-4xl font-bold px-4 py-2 rounded-lg mt-4">
              Zepto
            </div>
          </div>

          <div className=" w-full h-20 flex gap-7 ml-88 mt-6">
            <i class="fa-solid fa-magnifying-glass text-3xl pt-3 bg-white h-14"></i>
            <input
              type="text"
              placeholder=" Search For chocolate box... "
              className="w-3xl border border-gray-300 rounded-md p-2 h-14 bg-white shadow-2xl"
            />
            <i class="fa-regular fa-user text-3xl mt-2.5"> </i>
            <i class="fa-solid fa-cart-shopping text-3xl mt-2.5"></i>
          </div>
        </div>
      </nav>
    </div>
  )
}
