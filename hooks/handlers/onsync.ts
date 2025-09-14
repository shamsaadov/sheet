import { UseFormReturn } from "react-hook-form";

import { SheetHookState } from "../sheet";

function computeValueByPath(data: any, fieldName: string) {
  const splittedPath = fieldName.split(".");

  // Если список не вложен в другой список, то просто копируем значения
  if (splittedPath.length <= 1) return [...data[fieldName]];

  // Если список вложен в другой список, то необходимо
  // дойти до конечного списка
  const finishedData = splittedPath.reduce((acc, fieldPartPath) => {
    acc = acc[fieldPartPath];
    return acc;
  }, data);

  return [...finishedData];
}

/**
 * Синхронизирует состояние списка и формы
 */
export const onsync =
  <FilterFields, ListRow>(sheetObject: SheetHookState<FilterFields, ListRow>) =>
  (form: UseFormReturn<any>, fieldName: string) => {
    const { unsubscribe } = form.watch((data, options) => {
      if (options?.name?.startsWith(fieldName)) {
        sheetObject.list.set(computeValueByPath(data, fieldName) as any);
      }
    });
    return () => unsubscribe();
  };
