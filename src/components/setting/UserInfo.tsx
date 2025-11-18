import { FiSmartphone, FiUser, FiEdit2, FiCheck, FiBriefcase, FiHash, FiAward } from "react-icons/fi";
import { useState, type ChangeEvent } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function UserInfo() {
  const [userInfo, setUserInfo] = useState({
    firstName: "آریا",
    lastName: "حسینی",
    username: "hooti_user",
    phone: "09123456789",
    email: "user@example.com",
    profileImage: "",
    subscription: "طلایی",
    accountType: "حقوقی",
    companyName: "فناوری اطلاعات هوتی",
    registrationNumber: "123456789",
    registrantPosition: "مدیر عامل"
  });

  const [editMode, setEditMode] = useState({
    firstName: false,
    lastName: false,
    username: false,
    email: false,
    companyName: false,
    registrationNumber: false,
    registrantPosition: false
  });

  const [isCheckingUsername, setIsCheckingUsername] = useState(false);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setUserInfo({ ...userInfo, profileImage: imageURL });
      toast.success("عکس پروفایل با موفقیت تغییر کرد");
    }
  };

  const handleChange = (field: string, value: string) => {
    setUserInfo({ ...userInfo, [field]: value });
  };

  const handleSave = async (field: keyof typeof editMode) => {
    if (field === "username") {
      //  چک کردن وجود نام کاربری در دیتابیس
      /*
      try {
        setIsCheckingUsername(true);
        const response = await fetch(`api address`);
        const data = await response.json();

        if (data.exists) {
          toast.error("این شناسه قبلاً استفاده شده است");
          setIsCheckingUsername(false);
          return;
        }
      } catch (error) {
        console.error("خطا در بررسی نام کاربری:", error);
        toast.error("خطا در ارتباط با سرور");
        setIsCheckingUsername(false);
        return;
      } finally {
        setIsCheckingUsername(false);
      }
      */
    }

    setEditMode({ ...editMode, [field]: false });
    toast.success("تغییرات ذخیره شد");
  };

  return (
    <div>
      <Toaster position="top-center" />

      <div className="text-gray-700 dark:text-gray-200 max-w-md mx-auto flex flex-col items-center gap-6">
        <div className="relative">
          {userInfo.profileImage ? (
            <img
              src={userInfo.profileImage}
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover border-2 border-[#C85CFF] shadow-md"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center border-2 border-[#C85CFF] shadow-md">
              <FiUser size={50} className="text-4xl text-gray-800 dark:text-gray-300 " />
            </div>
          )}
          <label
            htmlFor="profileImage"
            className="absolute bottom-0 right-0 bg-[#C85CFF] p-2 rounded-full cursor-pointer hover:bg-[#a44cd1] transition"
          >
            <FiEdit2 className="text-white text-sm" />
            <input
              type="file"
              id="profileImage"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>
        <div className="flex flex-row gap-5">
          <div className="bg-gradient-to-r from-[#C85CFF] to-[#903db9] text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md">
            اشتراک شما: {userInfo.subscription || "اشتراکی ندارید"}
          </div>

          <div className="bg-gray-100 dark:bg-zinc-800 text-gray-800 dark:text-gray-100 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm border border-[#C85CFF]">
            نوع حساب: {userInfo.accountType}
          </div>
        </div>

        <div className="flex flex-col gap-5 w-full overflow-y-auto h-80">
          <div className="flex items-center justify-between bg-gray-100 dark:bg-zinc-800 rounded-xl p-3 shadow-sm">
            {editMode.firstName ? (
              <input
                type="text"
                value={userInfo.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                className="bg-transparent border-b border-[#C85CFF] outline-none w-full text-right dark:text-gray-100"
              />
            ) : (
              <span className="dark:text-gray-100">
                {userInfo.firstName || "نام وارد نشده"}
              </span>
            )}
            <button
              onClick={() =>
                editMode.firstName
                  ? handleSave("firstName")
                  : setEditMode({ ...editMode, firstName: true })
              }
              className="text-[#8742a9] hover:text-[#C85CFF]"
            >
              {editMode.firstName ? <FiCheck /> : <FiEdit2 />}
            </button>
          </div>

          <div className="flex items-center justify-between bg-gray-100 dark:bg-zinc-800 rounded-xl p-3 shadow-sm">
            {editMode.lastName ? (
              <input
                type="text"
                value={userInfo.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                className="bg-transparent border-b border-[#C85CFF] outline-none w-full text-right dark:text-gray-100"
              />
            ) : (
              <span className="dark:text-gray-100">
                {userInfo.lastName || "نام خانوادگی وارد نشده"}
              </span>
            )}
            <button
              onClick={() =>
                editMode.lastName
                  ? handleSave("lastName")
                  : setEditMode({ ...editMode, lastName: true })
              }
              className="text-[#8742a9] hover:text-[#C85CFF]"
            >
              {editMode.lastName ? <FiCheck /> : <FiEdit2 />}
            </button>
          </div>

          <div className="flex items-center justify-between bg-gray-100 dark:bg-zinc-800 rounded-xl p-3 shadow-sm">
            {editMode.username ? (
              <input
                type="text"
                value={userInfo.username}
                onChange={(e) => handleChange("username", e.target.value)}
                className="bg-transparent border-b border-[#C85CFF] outline-none w-full text-right dark:text-gray-100"
              />
            ) : (
              <span className="dark:text-gray-100">
                {userInfo.username || "نام کاربری"}
              </span>
            )}
            <button
              onClick={() =>
                editMode.username
                  ? handleSave("username")
                  : setEditMode({ ...editMode, username: true })
              }
              className={`text-[#8742a9] hover:text-[#C85CFF] ${
                isCheckingUsername ? "opacity-50 cursor-wait" : ""
              }`}
              disabled={isCheckingUsername}
            >
              {editMode.username ? <FiCheck /> : <FiEdit2 />}
            </button>
          </div>

          <div className="flex items-center justify-between bg-gray-100 dark:bg-zinc-800 rounded-xl p-3 shadow-sm cursor-not-allowed">
            <span className="dark:text-gray-400 text-gray-400">
              {userInfo.phone}
            </span>
            <FiSmartphone className="text-gray-400" />
          </div>

          <div className="flex items-center justify-between bg-gray-100 dark:bg-zinc-800 rounded-xl p-3 shadow-sm">
            {editMode.email ? (
              <input
                type="email"
                value={userInfo.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="bg-transparent border-b border-[#C85CFF] outline-none w-full text-right dark:text-gray-100"
              />
            ) : (
              <span className="dark:text-gray-100">
                {userInfo.email || "ایمیل وارد نشده"}
              </span>
            )}
            <button
              onClick={() =>
                editMode.email
                  ? handleSave("email")
                  : setEditMode({ ...editMode, email: true })
              }
              className="text-[#8742a9] hover:text-[#C85CFF]"
            >
              {editMode.email ? <FiCheck /> : <FiEdit2 />}
            </button>
          </div>

          {/* فیلدهای مخصوص کاربران حقوقی */}
          <div className="border-t border-gray-300 dark:border-gray-600 pt-4 mt-2 space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 text-center">
              اطلاعات حقوقی
            </h3>
            
            <div className="flex items-center justify-between bg-gray-100 dark:bg-zinc-800 rounded-xl p-3 shadow-sm">
              {editMode.companyName ? (
                <input
                  type="text"
                  value={userInfo.companyName}
                  onChange={(e) => handleChange("companyName", e.target.value)}
                  className="bg-transparent border-b border-[#C85CFF] outline-none w-full text-right dark:text-gray-100"
                />
              ) : (
                <span className="dark:text-gray-100">
                  {userInfo.companyName || "نام شرکت وارد نشده"}
                </span>
              )}
              <button
                onClick={() =>
                  editMode.companyName
                    ? handleSave("companyName")
                    : setEditMode({ ...editMode, companyName: true })
                }
                className="text-[#8742a9] hover:text-[#C85CFF]"
              >
                {editMode.companyName ? <FiCheck /> : <FiEdit2 />}
              </button>
            </div>

            <div className="flex items-center justify-between bg-gray-100 dark:bg-zinc-800 rounded-xl p-3 shadow-sm">
              {editMode.registrationNumber ? (
                <input
                  type="text"
                  value={userInfo.registrationNumber}
                  onChange={(e) => handleChange("registrationNumber", e.target.value)}
                  className="bg-transparent border-b border-[#C85CFF] outline-none w-full text-right dark:text-gray-100"
                />
              ) : (
                <span className="dark:text-gray-100">
                  {userInfo.registrationNumber || "شماره ثبت شرکت وارد نشده"}
                </span>
              )}
              <button
                onClick={() =>
                  editMode.registrationNumber
                    ? handleSave("registrationNumber")
                    : setEditMode({ ...editMode, registrationNumber: true })
                }
                className="text-[#8742a9] hover:text-[#C85CFF]"
              >
                {editMode.registrationNumber ? <FiCheck /> : <FiEdit2 />}
              </button>
            </div>

            <div className="flex items-center justify-between bg-gray-100 dark:bg-zinc-800 rounded-xl p-3 shadow-sm">
              {editMode.registrantPosition ? (
                <input
                  type="text"
                  value={userInfo.registrantPosition}
                  onChange={(e) => handleChange("registrantPosition", e.target.value)}
                  className="bg-transparent border-b border-[#C85CFF] outline-none w-full text-right dark:text-gray-100"
                />
              ) : (
                <span className="dark:text-gray-100">
                  {userInfo.registrantPosition || "سمت وارد نشده"}
                </span>
              )}
              <button
                onClick={() =>
                  editMode.registrantPosition
                    ? handleSave("registrantPosition")
                    : setEditMode({ ...editMode, registrantPosition: true })
                }
                className="text-[#8742a9] hover:text-[#C85CFF]"
              >
                {editMode.registrantPosition ? <FiCheck /> : <FiEdit2 />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}