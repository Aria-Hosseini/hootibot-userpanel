import { IoIosSearch } from "react-icons/io";
import { FaUser, FaCrown ,FaBell } from "react-icons/fa";

export default function Header() {
  return (
    <>
      <header className="w-210" dir="rtl">
        <div className="flex flex-row justify-between items-center bg-[#FFFFFF] px-4 dark:bg-zinc-900">

          <div className="flex items-center gap-3 mr-30">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-200">
              <FaUser className="text-neutral-600" />
            </div>

            <div className="flex items-center gap-2">
              <span className="font-sm text-gray-800 font-bold dark:text-amber-50">ایلیا رضایی</span>
              
              <FaCrown className="text-yellow-400 text-lg" />
                <div className="mr-5">
                  <FaBell className="text-purple-600 text-lg cursor-pointer" />
                </div>
            </div>
          </div>

          <div className="flex flex-row items-center bg-neutral-100 px-2 py-1 w-80 border border-neutral-300 rounded-2xl dark:bg-zinc-800">
            <IoIosSearch className="dark:text-amber-50" />
            <input
              dir="rtl"
              type="text"
              placeholder="جستجو"
              className="text-sm px-11 focus:outline-none focus:ring-0 focus:border-none bg-neutral-100 dark:text-amber-50 dark:bg-zinc-800"
            />
          </div>
        </div>
      </header>
    </>
  );
}
