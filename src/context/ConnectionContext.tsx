import { createContext, useContext, useState, type ReactNode } from "react";

type ConnectionContextType = {
  isTelegramConnected: boolean;
  setIsTelegramConnected: (value: boolean) => void;
  isInstagramConnected: boolean;
  setIsInstagramConnected: (value: boolean) => void;
};

const ConnectionContext = createContext<ConnectionContextType | undefined>(undefined);

export const ConnectionProvider = ({ children }: { children: ReactNode }) => {
  const [isTelegramConnected, setIsTelegramConnected] = useState(false);
  const [isInstagramConnected, setIsInstagramConnected] = useState(false);

  return (
    <ConnectionContext.Provider
      value={{
        isTelegramConnected,
        setIsTelegramConnected,
        isInstagramConnected,
        setIsInstagramConnected,
      }}
    >
      {children}
    </ConnectionContext.Provider>
  );
};

export const useConnection = () => {
  const context = useContext(ConnectionContext);
  if (!context)
    throw new Error("useConnection باید داخل ConnectionProvider استفاده شود");
  return context;
};
