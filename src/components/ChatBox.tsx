import React, { useState, useRef, useEffect } from "react";
import { SiRobotframework } from "react-icons/si";
import { FaExpandAlt, FaRegWindowMinimize, FaPlay, FaPause } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { RiAttachmentLine } from "react-icons/ri";
import { MdOutlineKeyboardVoice } from "react-icons/md";

interface ButtonFloatProps {
  icon?: React.ReactNode;
}

const ChatBox: React.FC<ButtonFloatProps> = ({ icon }) => {
  const [openChat, setOpenChat] = useState(false);
  const [messages, setMessages] = useState< { text: string; sender: "user" | "bot"; time: string; fileUrl?: string; audioUrl?: string }[] >([{ text: "سلام چطور می‌تونم بهتون کمک کنم؟", sender: "bot", time: "۲۱:۰۰" }]);
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);

  const chatRef = useRef<HTMLDivElement>(null);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioChunks = useRef<Blob[]>([]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
        setOpenChat(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (inputValue.trim() === "") return;
    const now = new Date();
    const time = now.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { text: inputValue, sender: "user", time }]);
    setInputValue("");
  };

  const handleAttachClick = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fileUrl = URL.createObjectURL(file);
    const now = new Date();
    const time = now.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { text: file.name, sender: "user", time, fileUrl }]);
  };

  const handleVoiceRecord = async () => {
    if (isRecording && mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);

      audioChunks.current = [];
      recorder.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: "audio/webm" });
        const audioUrl = URL.createObjectURL(audioBlob);
        const now = new Date();
        const time = now.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });

        setMessages((prev) => [...prev, { text: "پیام صوتی", sender: "user", time, audioUrl }]);
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
    } catch (err) {
      alert("دسترسی به میکروفون داده نشد!");
    }
  };

  const AudioBubble = ({ src }: { src: string }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

    const togglePlay = () => {
      if (!audioRef.current) return;
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play();
      setIsPlaying(!isPlaying);
    };

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;

      const updateProgress = () => {
        setCurrentTime(audio.currentTime);
        setProgress((audio.currentTime / audio.duration) * 100);
      };

      const setMeta = () => setDuration(audio.duration);

      audio.addEventListener("timeupdate", updateProgress);
      audio.addEventListener("loadedmetadata", setMeta);
      audio.addEventListener("ended", () => setIsPlaying(false));

      return () => {
        audio.removeEventListener("timeupdate", updateProgress);
        audio.removeEventListener("loadedmetadata", setMeta);
      };
    }, []);

    const formatTime = (time: number) =>
      `${Math.floor(time / 60)}:${("0" + Math.floor(time % 60)).slice(-2)}`;

    return (
      <div className="flex flex-row-reverse items-center gap-3">
        <button
          onClick={togglePlay}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
            isPlaying ? "bg-indigo-100" : "bg-indigo-100"
          } text-purple-700 shadow-md`}
        >
          {isPlaying ? <FaPause size={12} /> : <FaPlay size={12} />}
        </button>

        <div className="flex flex-col w-40">
          <div dir="ltr" className="w-full h-1.5 bg-purple-200 rounded-full relative overflow-hidden">
            <div
              className="h-full bg-purple-400 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-[10px] text-purple-100 mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <audio ref={audioRef} src={src} preload="metadata" />
      </div>
    );
  };

  return (
    <div className="fixed right-5 bottom-10 md:right-70 z-60 flex flex-col items-end">
      {openChat && (
        <div ref={chatRef} className="flex flex-col justify-between bg-white dark:bg-gray-800 shadow-lg w-90 h-110 rounded-2xl mb-3">
          <div className="flex flex-row-reverse items-center justify-between bg-purple-700 py-2 px-1 rounded-t-2xl">
            <h2 dir="rtl" className="text-md font-bold text-gray-200 m-1 pl-5">
              چت با هوش مصنوعی
            </h2>
            <div className="flex flex-row space-x-3 ml-4">
              <button onClick={() => setOpenChat(false)} className="bg-red-600 hover:bg-red-600/50 rounded-full cursor-pointer">
                <IoMdClose size={22} className="text-gray-800" />
              </button>
              <button onClick={() => setOpenChat(false)} className="bg-amber-400 hover:bg-amber-400/50 rounded-full p-1 cursor-pointer">
                <FaRegWindowMinimize size={15} className="-translate-y-[5px] text-gray-800" />
              </button>
              <button className="bg-green-600 hover:bg-green-600/50 rounded-full p-1 cursor-pointer">
                <FaExpandAlt size={15} className="text-gray-800" />
              </button>
            </div>
          </div>

          <div dir="rtl"  className="flex flex-col items-start overflow-y-auto h-70 px-3 py-2 scrollbar-thin scrollbar-thumb-purple-300">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user" ? "flex-row-reverse self-end" : "flex-row self-start"
                } items-end gap-2 p-1`}
              >
                {msg.sender === "bot" && (
                  <div className="rounded-full bg-purple-100 p-2 text-purple-600 shadow-sm dark:bg-gray-600 dark:text-amber-50">
                    <SiRobotframework size={18} />
                  </div>
                )}

                <div
                  dir="rtl"
                  className={`rounded-2xl px-4 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.05)] ${
                    msg.sender === "user"
                      ? "bg-purple-600 text-white"
                      : "bg-white border border-purple-100 text-gray-800 dark:bg-gray-500 dark:text-amber-50"
                  }`}
                >
                  {msg.fileUrl ? (
                    <a href={msg.fileUrl} target="_blank" rel="noopener noreferrer" className="underline text-sm block">
                      📎 {msg.text}
                    </a>
                  ) : msg.audioUrl ? (
                    <AudioBubble src={msg.audioUrl} />
                  ) : (
                    <p className="text-sm">{msg.text}</p>
                  )}

                  <span
                    className={`text-[10px] float-left pt-1 ${
                      msg.sender === "user" ? "text-purple-200" : "text-gray-400"
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
            <div ref={endOfMessagesRef} />
          </div>

          <div className="flex flex-row-reverse justify-between border-t dark:bg-gray-900 rounded-b-2xl border-[#22222233] pt-2">
            <div className="pr-3 flex-1">
              <textarea
                dir="rtl"
                placeholder="چیزی بنویسید..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSend())}
                className="w-full h-10 resize-none outline-none text-sm bg-transparent dark:text-amber-50" />
            </div>

            <div className="flex flex-row items-center space-x-3 pl-5 pb-3">
              <button
                onClick={handleSend}
                className="bg-purple-700 hover:bg-purple-800 text-amber-50 px-2 py-1 rounded-md text-sm cursor-pointer"
              >
                ارسال
              </button>

              <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />

              <RiAttachmentLine size={20} className="cursor-pointer transition text-gray-900 hover:text-gray-900/50 dark:text-amber-50 dark:hover:text-gray-300" onClick={handleAttachClick} />

              <MdOutlineKeyboardVoice
                size={22}
                onClick={handleVoiceRecord}
                className={`cursor-pointer transition dark:text-amber-50 dark:hover:text-gray-300 ${ isRecording ? "text-red-500 animate-pulse" : "text-gray-900 hover:text-gray-900/50" }`}  />
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpenChat((prev) => !prev)}
        className="w-14 h-14 cursor-pointer bg-gradient-to-bl from-violet-700 to-violet-500 text-white rounded-full shadow-lg flex items-center justify-center hover:from-violet-800 hover:to-violet-600 transition-colors"
      >
        {openChat ? <IoMdClose size={25} /> : icon ? icon : <SiRobotframework size={25} />}
      </button>
    </div>
  );
};

export default ChatBox;
