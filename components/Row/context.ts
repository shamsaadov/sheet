import { createContext, useContext } from "react";

export const RowIndexContext = createContext<number | undefined>(undefined);

export const useRowIndex = () => {
  const context = useContext(RowIndexContext);
  if (context === undefined) {
    throw new Error("useRowIndex must be used within a RowIndexProvider");
  }
  return context;
};

export const RowCanExpandContext = createContext<boolean>(false);

export const useRowExpanded = () => {
  const context = useContext(RowCanExpandContext);

  return context;
};
