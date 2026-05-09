import { Search, Mic } from "@/src/shared/icons";

const Input = () => {
  return (
    <div className="flex items-center gap-4 max-w-2xl w-full">
      <div className="flex items-center flex-1 ">
        <input
          type="text"
          placeholder="Search"
          className="
            w-full
            h-10
            px-4
            border
            border-r-0
            border-[#CCCCCC]
            rounded-l-full
            outline-none
            placeholder:text-[#888888]
            focus:border-blue-500
          "
        />

        <button
          className="
            h-10
            px-6
            border
            border-[#D3D3D3]
            bg-[#F8F8F8]
            rounded-r-full
            hover:bg-[#F2F2F2]
            transition
          "
        >
          <Search size={24}/>
        </button>
      </div>

      <div
        className="
          flex
          items-center
          justify-center
          w-10
          h-10
          rounded-full
          cursor-pointer
          hover:bg-[#F2F2F2]
          transition
        "
      >
        <Mic size={24}/>
      </div>
    </div>
  )
}

export default Input