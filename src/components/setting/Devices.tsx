import { useEffect, useState } from "react";

type Session = {
  id: string;
  deviceName: string;
  ipAddress: string;
  loginTime: string;
};

const mockSessions: Session[] = [
  {
    id: "1",
    deviceName: "Chrome - Windows 10",
    ipAddress: "192.168.1.10",
    loginTime: "2025-10-10 14:32",
  },
  {
    id: "2",
    deviceName: "Safari - iPhone 13",
    ipAddress: "192.168.1.22",
    loginTime: "2025-10-09 09:15",
  },
  {
    id: "3",
    deviceName: "Firefox - Ubuntu",
    ipAddress: "192.168.1.33",
    loginTime: "2025-10-08 21:47",
  },
];

// useEffect(() => {
//   fetch("api address")
//     .then((res) => res.json())
//     .then((data) => setSessions(data))
//     .catch((err) => console.error("خطا در دریافت نشست‌ها:", err));
// }, []);

// const handleLogout = async (id: string) => {
//   try {
//     await fetch(`api address`, { method: "DELETE" });
//     setSessions((prev: any[]) => prev.filter((s) => s.id !== id));
//   } catch (err) {
//     console.error("خطا در خروج از نشست:", err);
//   }
// };

export default function Devices() {
  const [sessions, setSessions] = useState<Session[]>(mockSessions);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const handleLogout = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    setConfirmId(null);
  };

  return (
    <div className="max-w-2xl mx-auto mt-5 transition-colors duration-300 dark:bg-zinc-900 ">
      <h2 className="text-2xl text-center font-semibold mb-6 text-gray-800 dark:text-gray-100">
        دستگاه‌های فعال
      </h2>

      <div className="space-y-4">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm flex justify-between items-center transition-all duration-300 hover:shadow-md bg-gray-50 dark:bg-zinc-800"
          >
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                {session.deviceName}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                IP: {session.ipAddress}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {session.loginTime}
              </p>
            </div>

            <div>
              {confirmId === session.id ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleLogout(session.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
                  >
                    تأیید خروج
                  </button>
                  <button
                    onClick={() => setConfirmId(null)}
                    className="px-3 py-1 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                  >
                    لغو
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmId(session.id)}
                  className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
                >
                  خروج از دستگاه
                </button>
              )}
            </div>
          </div>
        ))}

        {sessions.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            هیچ دستگاه فعالی وجود ندارد.
          </p>
        )}
      </div>
    </div>
  );
}
