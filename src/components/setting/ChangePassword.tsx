import { useState, useMemo } from "react";
import toast, { Toaster } from "react-hot-toast";
import { HiEye, HiEyeOff } from "react-icons/hi";

export default function ChangePassword() {
  const [newPassword, setNewPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showRepeatPass, setShowRepeatPass] = useState(false);

  const calculateStrength = (password: string) => {
    let score = 0;

    if (password.length >= 8) score += 20;
    if (/[A-Z]/.test(password)) score += 20;
    if (/[a-z]/.test(password)) score += 30;
    if (/\d/.test(password)) score += 30;
    return Math.min(score, 100);
  };

  const passwordStrength = useMemo(
    () => calculateStrength(newPassword),
    [newPassword]
  );

  const handleInitialSubmit = () => {
    if (newPassword.trim().length < 6) {
      toast.error("رمز عبور باید حداقل 8 کاراکتر باشد");
      return;
    }

    if (passwordStrength < 80) {
      toast.error("قدرت رمز عبور پایین است");
      return;
    }

    setShowConfirm(true);
  };

  const handleFinalSubmit = () => {
    if (repeatPassword !== newPassword) {
      toast.error("رمز عبور با تکرار آن مطابقت ندارد");
      return;
    }

    toast.success("رمز عبور با موفقیت تغییر کرد");
    setShowConfirm(false);
    setNewPassword("");
    setRepeatPassword("");
  };

  const inputStyle ="w-full pl-3 pr-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 bg-white text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C85CFF]/60 transition-all duration-300 placeholder:text-gray-400 dark:placeholder:text-gray-500";

  const getBarColor = (percent: number) => {
    if (percent < 40) return "bg-red-500";
    if (percent < 70) return "bg-yellow-500";
    if (percent < 90) return "bg-blue-500";
    return "bg-green-500";
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 dark:bg-zinc-900 transition-colors duration-300 ">
      <Toaster position="top-center" />
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
        تغییر رمز عبور
      </h2>

      {!showConfirm ? (
        <div className="space-y-5">
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNewPass((prev) => !prev)}
              className="absolute right-3 top-4 text-xl cursor-pointer text-gray-500 dark:text-gray-300 hover:text-[#C85CFF] transition"
            >
              {showNewPass ? <HiEyeOff /> : <HiEye />}
            </button>
            <input
              dir="ltr"
              type={showNewPass ? "text" : "password"}
              placeholder="رمز عبور جدید"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={inputStyle}
            />
          </div>

          {newPassword && (
            <div className="space-y-2">
              <div className="h-2 w-full bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${getBarColor(
                    passwordStrength
                  )}`}
                  style={{ width: `${passwordStrength}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                <span>قدرت رمز:</span>
                <span>{passwordStrength}%</span>
              </div>
            </div>
          )}

          <button
            onClick={handleInitialSubmit}
            className="w-full py-3 rounded-lg cursor-pointer font-semibold bg-gradient-to-r from-[#C85CFF] to-[#9844c2] text-white hover:opacity-90 active:scale-95 transition-all duration-200 shadow-md"
          >
            تأیید رمز عبور
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
            لطفاً رمز عبور را دوباره وارد کنید
          </p>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowRepeatPass((prev) => !prev)}
              className="absolute right-3 top-4 text-xl cursor-pointer text-gray-500 dark:text-gray-300 hover:text-[#C85CFF] transition"
            >
              {showRepeatPass ? <HiEyeOff /> : <HiEye />}
            </button>
            <input
              dir="ltr"
              type={showRepeatPass ? "text" : "password"}
              placeholder="تکرار رمز عبور"
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
              className={inputStyle}
            />
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleFinalSubmit}
              className="flex-1 py-3 rounded-lg cursor-pointer font-semibold bg-gradient-to-r from-[#C85CFF] to-[#903db9] text-white hover:opacity-90 active:scale-95 transition-all duration-200 shadow-md"
            >
              تأیید نهایی
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              className="flex-1 py-3 rounded-lg cursor-pointer font-semibold border border-zinc-300 dark:border-zinc-600 text-gray-700 dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-95 transition-all duration-200"
            >
              لغو
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
