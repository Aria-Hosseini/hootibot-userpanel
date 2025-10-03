import { createContext } from "react";

export type Subscription = {
  name: string;
  price: number;
};

export type AddtoCheckoutContextType = {
  subscriptions: Subscription[];
  addSubscription: (sub: Subscription) => void;
};

export const AddtoCheckoutContext = createContext<AddtoCheckoutContextType | undefined>(undefined);
