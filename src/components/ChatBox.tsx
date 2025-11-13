import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaExpandAlt,
  FaRegWindowMinimize,
  FaPlay,
  FaPause,
} from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { RiAttachmentLine } from "react-icons/ri";
import { MdFullscreenExit, MdOutlineKeyboardVoice } from "react-icons/md";

interface ButtonFloatProps {
  icon?: React.ReactNode;
}

const ChatBox: React.FC<ButtonFloatProps> = ({ icon }) => {
  const [openChat, setOpenChat] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [messages, setMessages] = useState<
    {
      text: string;
      sender: "user" | "bot";
      time: string;
      fileUrl?: string;
      audioUrl?: string;
    }[]
  >([
    { text: "سلام چطور می‌تونم بهتون کمک کنم؟", sender: "bot", time: "۲۱:۰۰" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(
    null
  );
  const [isFullScreen, setIsFullScreen] = useState(false);

  const chatRef = useRef<HTMLDivElement>(null);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioChunks = useRef<Blob[]>([]);

  const chatVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 25,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 20,
      transition: {
        duration: 0.2,
      },
    },
  };

  const buttonVariants = {
    tap: { scale: 0.9 },
    hover: { scale: 1.1 },
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
        handleClose();
      }
    }

    if (openChat) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openChat]);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setOpenChat(false);
      setIsClosing(false);
    }, 200);
  };

  const handleExpand = () => {
    setIsFullScreen((prev) => !prev);
  };

  const handleSend = () => {
    if (inputValue.trim() === "") return;
    const now = new Date();
    const time = now.toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((prev) => [
      ...prev,
      { text: inputValue, sender: "user", time },
    ]);
    setInputValue("");
  };

  const handleAttachClick = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fileUrl = URL.createObjectURL(file);
    const now = new Date();
    const time = now.toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((prev) => [
      ...prev,
      { text: file.name, sender: "user", time, fileUrl },
    ]);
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
        const time = now.toLocaleTimeString("fa-IR", {
          hour: "2-digit",
          minute: "2-digit",
        });

        setMessages((prev) => [
          ...prev,
          { text: "پیام صوتی", sender: "user", time, audioUrl },
        ]);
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
      <div className="flex items-center gap-3">
        <div className="flex flex-col w-40">
          <div className="w-full h-1.5 bg-purple-200 rounded-full relative overflow-hidden">
            <motion.div
              className="h-full bg-purple-400 rounded-full transition-all ease-linear absolute left-0"
              style={{ width: `${progress === 100 ? 0 : progress}%` }}
              initial={{ width: 0 }}
              animate={{ width: `${progress === 100 ? 0 : progress}%` }}
            ></motion.div>
          </div>
          <div className="flex justify-between text-[10px] text-purple-100 mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={togglePlay}
          className={`cursor-pointer size-9 rounded-full flex items-center justify-center transition-all duration-200 ${
            isPlaying ? "bg-indigo-100" : "bg-indigo-100"
          } text-accent shadow-md`}
        >
          {isPlaying ? <FaPause size={12} /> : <FaPlay size={12} />}
        </motion.button>

        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
        />
      </div>
    );
  };

  return (
    <div
      dir="rtl"
      className="fixed right-5 md:right-67 bottom-10 z-60 flex flex-col"
    >
      {/* Chatbox header */}
      <AnimatePresence>
        {openChat && !isClosing && (
          <motion.div
            ref={chatRef}
            variants={chatVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`flex flex-col justify-between bg-white dark:bg-gray-800 shadow-lg mb-3 ${
              isFullScreen
                ? "h-screen w-screen fixed inset-0 z-10"
                : "w-90 h-110 rounded-2xl"
            }`}
          >
            <div
              className={`flex items-center justify-between bg-accent py-2 px-1 ${
                isFullScreen ? "" : "rounded-t-2xl"
              }`}
            >
              <h2 className="text-md font-bold text-gray-200 m-1 pl-5 mr-3">
                چت با هوش مصنوعی
              </h2>
              <div className="flex space-x-3 ml-4">
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={handleExpand}
                  className="bg-white hover:bg-white/80 rounded-full p-1 cursor-pointer"
                >
                  {isFullScreen ? (
                    <MdFullscreenExit
                      size={15}
                      className="text-accent"
                    />
                  ) : (
                    <FaExpandAlt
                      size={15}
                      className="text-accent"
                    />
                  )}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={handleClose}
                  className="bg-white hover:bg-white/80 rounded-full p-1 cursor-pointer"
                >
                  <FaRegWindowMinimize
                    size={15}
                    className="-translate-y-[5px] text-accent"
                  />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={handleClose}
                  className="bg-white hover:bg-white/80 rounded-full cursor-pointer"
                >
                  <IoMdClose
                    size={22}
                    className="text-accent"
                  />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div
              dir="ltr"
              className="flex flex-col overflow-y-auto h-[90%] px-3 py-2"
              style={{
                scrollbarWidth: "thin",
              }}
            >
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex ${
                    msg.sender === "user"
                      ? "flex-row-reverse self-end"
                      : "flex-row self-start"
                  } items-end gap-2 p-1`}
                >
                  {msg.sender === "bot" && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="rounded-full bg-purple-100 p-2 text-accent shadow-sm dark:bg-gray-600 dark:text-amber-50"
                    >
                      <img
                        src="/imgs/chatbox.png"
                        alt="چت باکس"
                        className="size-5"
                      />
                    </motion.div>
                  )}

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    dir="rtl"
                    className={`rounded-2xl px-4 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.05)] ${
                      msg.sender === "user"
                        ? "bg-accent text-white shadow-md"
                        : "bg-white border border-purple-100 text-gray-800 dark:bg-gray-500 dark:text-amber-50"
                    }`}
                  >
                    {msg.fileUrl ? (
                      <a
                        href={msg.fileUrl}
                        dir="ltr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-sm block"
                      >
                        📎 {msg.text}
                      </a>
                    ) : msg.audioUrl ? (
                      <AudioBubble src={msg.audioUrl} />
                    ) : (
                      <p className="text-sm">{msg.text}</p>
                    )}

                    <span
                      className={`text-[10px] float-left pt-1 ${
                        msg.sender === "user"
                          ? "text-purple-200"
                          : "text-gray-400"
                      }`}
                    >
                      {msg.time}
                    </span>
                  </motion.div>
                </motion.div>
              ))}
              <div ref={endOfMessagesRef} />
            </div>

            {/* Typing form */}
            <div className="flex justify-between border-t dark:bg-gray-900 rounded-b-2xl border-[#22222233] pt-2 pr-2">
              <div className="pr-3 flex-1">
                <textarea
                  placeholder="چیزی بنویسید..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    !e.shiftKey &&
                    (e.preventDefault(), handleSend())
                  }
                  className="w-full h-10 resize-none outline-none text-sm bg-transparent dark:text-amber-50"
                />
              </div>

              <div className="flex items-center space-x-3 pl-5 pb-3">
                <motion.div whileTap={{ scale: 0.8 }}>
                  <RiAttachmentLine
                    size={20}
                    className="cursor-pointer transition text-gray-900 hover:text-gray-900/50 dark:text-amber-50 dark:hover:text-gray-300"
                    onClick={handleAttachClick}
                  />
                </motion.div>

                <motion.div whileTap={{ scale: 0.8 }}>
                  <MdOutlineKeyboardVoice
                    size={22}
                    onClick={handleVoiceRecord}
                    className={`cursor-pointer transition dark:text-amber-50 dark:hover:text-gray-300 ${
                      isRecording
                        ? "text-red-500 animate-pulse"
                        : "text-gray-900 hover:text-gray-900/50"
                    }`}
                  />
                </motion.div>

                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleFileChange}
                />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSend}
                  className="bg-accent hover:bg-accent/80 text-amber-50 px-2 py-1 rounded-md text-sm cursor-pointer"
                >
                  ارسال
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chatbox button */}
      <motion.button
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        onClick={() => {
          if (openChat) {
            handleClose();
          } else {
            setOpenChat(true);
          }
        }}
        className="size-14 outline-none cursor-pointer bg-purple-300 hover:bg-purple-300 shadow-2xl border border-accent/20 text-accent rounded-full  flex items-center justify-center transition-colors"
      >
        {openChat ? (
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
          >
            <IoMdClose size={25} />
          </motion.div>
        ) : icon ? (
          icon
        ) : (
          <motion.div
            whileHover={{ rotate: 15 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="size-full flex justify-center items-center"
          >
            <img
              src="/imgs/chatbox.png"
              alt="چت باکس"
              className="size-8"
            />
          </motion.div>
        )}
      </motion.button>
    </div>
  );
};

export default ChatBox;
