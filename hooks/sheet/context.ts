import { createContext, useContext } from "react";

import { useSheet } from "./sheet";

/** Контекст для передачи объекта скроллера в компоненты
 *  которые лежат глубоко в дереве
 *
 *  @example
 *  const sheet = useSheet();
 *
 *  return (
 *    <SheetContext.Provider value={sheet}>
 *      <Filter />
 *    </SheetContext.Provider>
 *  );
 */
export const SheetContext = createContext<ReturnType<typeof useSheet>>(null);

export const useGetSheetContext = () => {
  const sheetContext = useContext(SheetContext);

  if (!sheetContext)
    throw new Error("useGetSheetContext call not inside SheetContext.Provider");

  return sheetContext;
};
