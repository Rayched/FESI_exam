import { createContext } from "react";

export const ModalContext = createContext<(() => void)|null>(null);