import React, { useState, useRef, useEffect } from "react";
import { SiRobotframework } from "react-icons/si";

interface ButtonFloatProps {
  icon?: React.ReactNode;
}

const ButtonFloat: React.FC<ButtonFloatProps> = ({ icon }) => {
  const [openChat, setOpenChat] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
        setOpenChat(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-70 z-50 flex flex-col items-end">
      {openChat && (
        <div
          ref={chatRef}
          className="mb-2 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg w-64"
        >
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2">
            چت بات
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            اینجا می‌تونی پیام‌ها رو نمایش بدی یا فرم چت قرار بدی.
          </p>
        </div>
      )}

      <button
        onClick={() => setOpenChat((prev) => !prev)}
        className="
          w-14 
          h-14 
          bg-gradient-to-bl from-violet-700 to-violet-500
          text-white 
          rounded-full 
          shadow-lg 
          flex 
          items-center 
          justify-center 
          hover:from-violet-800 hover:to-violet-600
          transition-colors
          
        "
      >
        {icon ? icon : <SiRobotframework size={25} />}
      </button>
    </div>
  );
};

export default ButtonFloat;
